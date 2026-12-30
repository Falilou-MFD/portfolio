import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.LOAD_PORT || 4173);
const base = `http://127.0.0.1:${port}`;
const durationMs = Number(process.env.LOAD_DURATION_MS || 10000);
const concurrency = Number(process.env.LOAD_CONCURRENCY || 25);

const routes = [
  "/fr/",
  "/en/",
  "/fr/projects/",
  "/en/projects/",
  "/fr/cv/",
  "/en/cv/",
  "/assets/styles.css",
  "/assets/app.js",
  "/assets/cv/CV_Mouhamadou_Falilou_DIAGNE_FR.pdf",
];

function percentile(values, p) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return sorted[idx];
}

async function waitForServer(url, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // server not ready yet
    }
    await delay(150);
  }
  throw new Error(`Server did not start within ${timeoutMs}ms`);
}

async function run() {
  const server = spawn(process.execPath, ["scripts/serve.mjs"], {
    cwd: root,
    env: { ...process.env, PORT: String(port) },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let serverErr = "";
  server.stderr.on("data", (d) => {
    serverErr += d.toString();
  });

  try {
    await waitForServer(`${base}/fr/`);

    const latencies = [];
    let ok = 0;
    let failed = 0;
    let bytes = 0;
    const started = Date.now();
    const deadline = started + durationMs;

    async function worker(id) {
      let i = id;
      while (Date.now() < deadline) {
        const route = routes[i % routes.length];
        i += 1;
        const t0 = performance.now();
        try {
          const res = await fetch(`${base}${route}`);
          const body = await res.arrayBuffer();
          const ms = performance.now() - t0;
          latencies.push(ms);
          bytes += body.byteLength;
          if (res.status >= 200 && res.status < 400) ok += 1;
          else failed += 1;
        } catch {
          latencies.push(performance.now() - t0);
          failed += 1;
        }
      }
    }

    await Promise.all(Array.from({ length: concurrency }, (_, i) => worker(i)));
    const elapsed = (Date.now() - started) / 1000;
    const total = ok + failed;
    const rps = total / elapsed;
    const summary = {
      duration_s: Number(elapsed.toFixed(2)),
      concurrency,
      requests_total: total,
      requests_ok: ok,
      requests_failed: failed,
      error_rate_pct: Number(((failed / Math.max(total, 1)) * 100).toFixed(2)),
      throughput_rps: Number(rps.toFixed(2)),
      throughput_mbps: Number(((bytes / elapsed / (1024 * 1024)) * 8).toFixed(2)),
      latency_ms: {
        min: Number(Math.min(...latencies).toFixed(2)),
        p50: Number(percentile(latencies, 50).toFixed(2)),
        p95: Number(percentile(latencies, 95).toFixed(2)),
        p99: Number(percentile(latencies, 99).toFixed(2)),
        max: Number(Math.max(...latencies).toFixed(2)),
      },
    };

    console.log(JSON.stringify(summary, null, 2));

    const maxErrorRate = Number(process.env.LOAD_MAX_ERROR_RATE_PCT || 1);
    const minRps = Number(process.env.LOAD_MIN_RPS || 20);
    if (summary.error_rate_pct > maxErrorRate) {
      throw new Error(`Error rate too high: ${summary.error_rate_pct}% > ${maxErrorRate}%`);
    }
    if (summary.throughput_rps < minRps) {
      throw new Error(`Throughput too low: ${summary.throughput_rps} rps < ${minRps} rps`);
    }
  } finally {
    server.kill();
    await Promise.race([once(server, "exit"), delay(2000)]);
    if (serverErr.trim()) {
      // Keep server stderr available for debugging, but don't fail on noise.
      console.error(serverErr.trim());
    }
  }
}

run().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
