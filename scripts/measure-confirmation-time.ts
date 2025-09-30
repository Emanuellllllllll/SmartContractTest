import { ethers } from "ethers";

async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545"); // Change to your node if needed
  const accounts = await provider.listAccounts();
  if (!accounts || accounts.length === 0) throw new Error("No accounts available");
  const signer = await provider.getSigner();

  // Send a simple transaction (self-transfer)
  const tx = await signer.sendTransaction({
    to: accounts[0],
    value: ethers.parseEther("0.001"),
  });
  const submitTime = Date.now();
  console.log(`Tx submitted at: ${new Date(submitTime).toISOString()}`);
  console.log(`Tx hash: ${tx.hash}`);

  const receipt = await tx.wait();
  const confirmTime = Date.now();
  console.log(`Tx confirmed at: ${new Date(confirmTime).toISOString()}`);
  if (receipt) {
    console.log(`Block number: ${receipt.blockNumber}`);
    console.log(`Confirmation time: ${(confirmTime - submitTime) / 1000}s`);
  } else {
    console.log("Transaction receipt is null.");
  }
}

main().catch(console.error);
