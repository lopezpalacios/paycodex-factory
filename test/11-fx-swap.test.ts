import { expect } from "chai";
import { ethers } from "hardhat";

describe("FxSwap (11)", () => {
  it("atomically swaps two tokens", async () => {
    const [alice, bob] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const usdc = await Mock.deploy("USDC", "USDC");
    const eurc = await Mock.deploy("EURC", "EURC");

    await usdc.mint(alice.address, ethers.parseUnits("1100", 6));
    await eurc.mint(bob.address, ethers.parseUnits("1000", 6));

    const Swap = await ethers.getContractFactory("FxSwap");
    const swap = await Swap.deploy();

    await usdc.connect(alice).approve(await swap.getAddress(), ethers.MaxUint256);
    await eurc.connect(bob).approve(await swap.getAddress(), ethers.MaxUint256);

    await swap.swap(
      await usdc.getAddress(),
      ethers.parseUnits("1100", 6),
      await eurc.getAddress(),
      ethers.parseUnits("1000", 6),
      alice.address,
      bob.address,
    );
    expect(await eurc.balanceOf(alice.address)).to.equal(ethers.parseUnits("1000", 6));
    expect(await usdc.balanceOf(bob.address)).to.equal(ethers.parseUnits("1100", 6));
  });
});
