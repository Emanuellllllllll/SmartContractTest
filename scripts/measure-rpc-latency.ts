import { ethers } from "ethers";

async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545"); // Change to your node if needed
  const NUM_REQUESTS = 100;
  const latencies: number[] = [];

  for (let i = 0; i < NUM_REQUESTS; i++) {
    const start = Date.now();
    await provider.getBlockNumber();
    const end = Date.now();
    latencies.push(end - start);
  }

  latencies.sort((a, b) => a - b);
  const p95 = latencies[Math.floor(NUM_REQUESTS * 0.95)];
  const p99 = latencies[Math.floor(NUM_REQUESTS * 0.99)];

  console.log(`RPC P95 Latency: ${p95}ms`);
  console.log(`RPC P99 Latency: ${p99}ms`);
}

main().catch(console.error);
