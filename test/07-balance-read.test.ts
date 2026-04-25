import { expect } from "chai";
import { ethers } from "hardhat";

describe("BalanceAggregator (07)", () => {
  it("reads multiple account balances + multiple token balances", async () => {
    const [a, b, c] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const t1 = await Mock.deploy("USDC", "USDC");
    const t2 = await Mock.deploy("EURC", "EURC");
    await t1.mint(a.address, 100n);
    await t1.mint(b.address, 200n);
    await t2.mint(a.address, 300n);

    const Agg = await ethers.getContractFactory("BalanceAggregator");
    const agg = await Agg.deploy();

    const balances = await agg.balancesOf(await t1.getAddress(), [a.address, b.address, c.address]);
    expect(balances.map((x: bigint) => x.toString())).to.deep.equal(["100", "200", "0"]);

    const multi = await agg.multiTokenBalance(a.address, [
      await t1.getAddress(),
      await t2.getAddress(),
    ]);
    expect(multi.map((x: bigint) => x.toString())).to.deep.equal(["100", "300"]);
  });
});
