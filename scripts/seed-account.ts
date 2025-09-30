import { ethers } from "ethers";

// This script seeds a known account with a known private key and balance on the local Hardhat node.
// You can use this for deterministic testing and demo purposes.

async function main() {
  // Example known private key (DO NOT use in production!)
  const privateKey = "0x59c6995e998f97a5a0044976f7d4e20d3d5b6e3e7c3c6c3e3c3c6c3e3c3c6c3e";
  // Use Hardhat's provider and get pre-funded signer
  // Connect to local Hardhat node
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  // Use the first default Hardhat account as funder (from your node output)
  const funderKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
  const funder = new ethers.Wallet(funderKey, provider);
  console.log(`Funder address: ${funder.address}`);
  const wallet = new ethers.Wallet(privateKey, provider);

  // Fund the account from the first default Hardhat account
  // Use the first Hardhat default account as funder (well-known key for local node)
  const tx = await funder.sendTransaction({
    to: wallet.address,
    value: ethers.parseEther("10"),
  });
  await tx.wait();

  console.log(`Seeded account ${wallet.address} with 10 ETH`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
