import * as chai from "chai";
import chaiAsPromised from "chai-as-promised";
import { ethers } from "ethers";
chai.use(chaiAsPromised);
const { expect } = chai;

describe("RPC/CLI Assertions", function () {
  let provider: ethers.JsonRpcProvider;
  let rpcUrl: string;

  before(() => {
    // Try to get the RPC URL from env or fallback to localhost
    rpcUrl = (process.env as Record<string, string | undefined>).SEPOLIA_RPC_URL || "http://127.0.0.1:8545";
    provider = new ethers.JsonRpcProvider(rpcUrl);
  });

  it("should get the latest block number (positive case)", async () => {
    const blockNumber = await provider.getBlockNumber();
    expect(blockNumber).to.be.a("number");
    expect(blockNumber).to.be.gte(0);
  });

  it("should get the current gas price (positive case)", async () => {
    const gasPrice = await provider.getFeeData();
    // gasPrice is bigint or undefined; convert to number for assertion
    const price = gasPrice.gasPrice ? Number(gasPrice.gasPrice) : 0;
  expect(price).to.be.greaterThan(0);
  });

  it("should fail to get a block with an invalid hash (negative case)", async () => {
    const result = await provider.getBlock("0xdeadbeef");
    expect(result).to.be.null;
  });

  it("should fail to send a transaction with insufficient funds (negative case)", async () => {
    const wallet = ethers.Wallet.createRandom().connect(provider);
    await expect(
      wallet.sendTransaction({
        to: ethers.Wallet.createRandom().address,
        value: ethers.parseEther("1000"), // likely more than any test account
      })
    ).to.be.rejectedWith(Error);
  });

  it("should return error for invalid RPC method (negative case)", async () => {
    // @ts-ignore
  await expect(provider.send("eth_invalidMethod", [])).to.be.rejectedWith(Error);
  });
});
