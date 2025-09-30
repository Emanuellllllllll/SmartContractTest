import { ethers } from "ethers";
import fs from "fs";

async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  // Use the first Hardhat account as sender
  const senderKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
  const sender = new ethers.Wallet(senderKey, provider);

  // Read Counter ABI
  const artifact = JSON.parse(fs.readFileSync("artifacts/contracts/Counter.sol/Counter.json", "utf8"));
  // Use the deployed address from your previous step
  const address = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
  const counter = new ethers.Contract(address, artifact.abi, sender);

  // Read initial value
  let value = await counter.x();
  console.log(`Initial value: ${value}`);

  // Increment
  const tx = await counter.inc();
  await tx.wait();
  value = await counter.x();
  console.log(`Value after inc(): ${value}`);

  // Increment by 5, fetch latest nonce
  const latestNonce = await provider.getTransactionCount(sender.address, "latest");
  const tx2 = await counter.incBy(5, { nonce: latestNonce });
  await tx2.wait();
  value = await counter.x();
  console.log(`Value after incBy(5): ${value}`);
}

main().catch(console.error);
