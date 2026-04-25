import { expect } from "chai";
import { ethers } from "hardhat";
import { time } from "@nomicfoundation/hardhat-network-helpers";

describe("SCFFlow (33)", () => {
  it("buyer approve -> financier funds supplier -> buyer repays at maturity", async () => {
    const [buyer, supplier, financier] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const t = await Mock.deploy("USDC", "USDC");
    await t.mint(buyer.address, ethers.parseUnits("10000", 6));
    await t.mint(financier.address, ethers.parseUnits("9700", 6));

    const SCF = await ethers.getContractFactory("SCFFlow");
    const scf = await SCF.deploy();

    const id = ethers.keccak256(ethers.toUtf8Bytes("INV-1"));
    const maturity = (await time.latest()) + 86400 * 30;
    await scf
      .connect(buyer)
      .register(
        id,
        supplier.address,
        await t.getAddress(),
        ethers.parseUnits("10000", 6),
        ethers.parseUnits("300", 6),
        maturity,
      );

    await scf.connect(buyer).approve(id);

    await t.connect(financier).approve(await scf.getAddress(), ethers.MaxUint256);
    await scf.connect(financier).fund(id);
    expect(await t.balanceOf(supplier.address)).to.equal(ethers.parseUnits("9700", 6));

    await time.increaseTo(maturity);
    await t.connect(buyer).approve(await scf.getAddress(), ethers.MaxUint256);
    await scf.connect(buyer).repay(id);
    expect(await t.balanceOf(financier.address)).to.equal(ethers.parseUnits("10000", 6));
  });
});
