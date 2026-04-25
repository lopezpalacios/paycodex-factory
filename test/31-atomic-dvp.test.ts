import { expect } from "chai";
import { ethers } from "hardhat";

describe("AtomicDvP (31)", () => {
  it("settles cash and security atomically", async () => {
    const [buyer, seller] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const cash = await Mock.deploy("USDC", "USDC");
    const sec = await Mock.deploy("BondTok", "BOND");

    await cash.mint(buyer.address, ethers.parseUnits("100000", 6));
    await sec.mint(seller.address, ethers.parseUnits("100", 18));

    const DvP = await ethers.getContractFactory("AtomicDvP");
    const dvp = await DvP.deploy();

    await cash.connect(buyer).approve(await dvp.getAddress(), ethers.MaxUint256);
    await sec.connect(seller).approve(await dvp.getAddress(), ethers.MaxUint256);

    await dvp.settle(
      await cash.getAddress(),
      ethers.parseUnits("100000", 6),
      await sec.getAddress(),
      ethers.parseUnits("100", 18),
      buyer.address,
      seller.address,
    );
    expect(await cash.balanceOf(seller.address)).to.equal(ethers.parseUnits("100000", 6));
    expect(await sec.balanceOf(buyer.address)).to.equal(ethers.parseUnits("100", 18));
  });
});
