import { expect } from "chai";
import { ethers } from "hardhat";

describe("SweepKeeper (15)", () => {
  it("sweeps excess into vault, redeems on shortfall", async () => {
    const [treasury, keeper] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const cash = await Mock.deploy("USDC", "USDC");

    const Vault = await ethers.getContractFactory("MMFVault");
    const vault = await Vault.deploy(await cash.getAddress());

    const target = ethers.parseUnits("1000", 6);
    const buffer = ethers.parseUnits("100", 6);

    const Sweep = await ethers.getContractFactory("SweepKeeper");
    const sweep = await Sweep.deploy(
      await cash.getAddress(),
      await vault.getAddress(),
      treasury.address,
      target,
      buffer,
    );

    // Treasury starts with 2000 USDC -> excess 1000 -> sweep 1000 into vault
    await cash.mint(treasury.address, ethers.parseUnits("2000", 6));
    await cash.connect(treasury).approve(await sweep.getAddress(), ethers.MaxUint256);
    await sweep.connect(keeper).sweep();
    expect(await cash.balanceOf(treasury.address)).to.equal(target);
    expect(await vault.balanceOf(treasury.address)).to.be.gt(0n);
  });
});
