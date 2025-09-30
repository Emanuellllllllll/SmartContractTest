import { ethers } from "ethers";
import fs from "fs";

async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  // Use the first Hardhat account as deployer
  const deployerKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
  const deployer = new ethers.Wallet(deployerKey, provider);

  // Read Counter ABI and bytecode from Hardhat artifacts
  const artifact = JSON.parse(fs.readFileSync("artifacts/contracts/Counter.sol/Counter.json", "utf8"));
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, deployer);

  const contract = await factory.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  console.log(`Counter deployed at: ${address}`);
}

main().catch(console.error);
