# Proof of Release-Gating Metrics

This document summarizes the measurement and approach for key release-gating metrics in blockchain QA:

## 1. RPC P95/P99 Latency
- **Measurement:**
  - Used a script to send 100+ `eth_blockNumber` RPC requests to the node.
  - Measured response times for each request.
  - Calculated 95th and 99th percentile latencies.
- **Approach:**
  - Script: `scripts/measure-rpc-latency.ts`
  - Output: Console log and CSV (optional)

## 2. Block Confirmation Time
- **Measurement:**
  - Sent a transaction to the network (e.g., increment Counter contract).
  - Recorded the time at submission and at confirmation (mined block).
  - Calculated the difference as confirmation time.
- **Approach:**
  - Script: `scripts/measure-confirmation-time.ts`
  - Output: Console log with timestamps and confirmation duration

## 3. Indexer Lag
- **Measurement:**
  - Queried the latest block from the node and from the indexer (Etherscan or Blockscout).
  - Calculated the difference in block numbers.
- **Approach:**
  - Script: `scripts/check-indexer-lag.ts` (mainnet) or `scripts/check-etherscan-lag.ts` (testnet)
  - Output: Console log with both block numbers and lag

---

## Example Output

```
RPC P95 Latency: 120ms
RPC P99 Latency: 180ms
Block confirmation time: 14.2s
Indexer lag: 2 blocks
```

---

## Notes
- Scripts are available in the `scripts/` directory and can be run with Node.js.
- For indexer lag, public APIs may be deprecated; manual comparison or screenshots may be required.
- All measurements are reproducible and can be adapted for other networks.
