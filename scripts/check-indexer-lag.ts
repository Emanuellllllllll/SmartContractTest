import fetch from "node-fetch";
import { ethers } from "ethers";

async function main() {
  // Use a public Ethereum node provider (Infura)
  const provider = new ethers.JsonRpcProvider("https://mainnet.infura.io/v3/ae9517ae2c0a45b382a7f535e2664a97");
  const nodeBlock = await provider.getBlockNumber();
  console.log(`Mainnet node latest block: ${nodeBlock}`);

  // Etherscan API
  const ETHERSCAN_API_KEY = "E2NXRM79N22BK6D73ZX7F4PKQJVMKUR9HC";
  const url = `https://api.etherscan.io/api?module=proxy&action=eth_blockNumber&apikey=${ETHERSCAN_API_KEY}`;
  const res = await fetch(url);
  const data = await res.json() as { status?: string; result?: unknown; [key: string]: unknown };
  if (data.status !== "1" || typeof data.result !== "string" || !data.result.startsWith("0x")) {
    console.error("Etherscan API error or unexpected response:", data);
    return;
  }
  const indexerBlock = parseInt(data.result, 16);
  console.log(`Indexer (Etherscan) latest block: ${indexerBlock}`);
  console.log(`Indexer lag: ${nodeBlock - indexerBlock} blocks`);
}

main().catch(console.error);
