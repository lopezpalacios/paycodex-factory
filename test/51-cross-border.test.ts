import { expect } from "chai";
import { ethers } from "hardhat";

describe("CrossBorderPayment (51)", () => {
  it("swaps USDC for EURC via DEX and pays supplier", async () => {
    const [payer, supplier] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const usdc = await Mock.deploy("USDC", "USDC");
    const eurc = await Mock.deploy("EURC", "EURC");
    await usdc.mint(payer.address, ethers.parseUnits("1100", 18));

    const Dex = await ethers.getContractFactory("MockDexRouter");
    const dex = await Dex.deploy();
    // Fund the DEX with EURC liquidity
    await eurc.mint(await dex.getAddress(), ethers.parseUnits("10000", 18));

    const XB = await ethers.getContractFactory("CrossBorderPayment");
    const xb = await XB.deploy(await dex.getAddress());

    await usdc.connect(payer).approve(await xb.getAddress(), ethers.MaxUint256);
    const ref = ethers.keccak256(ethers.toUtf8Bytes("INV-XB-1"));

    await xb
      .connect(payer)
      .payAcrossCurrencies(
        await usdc.getAddress(),
        await eurc.getAddress(),
        ethers.parseUnits("1100", 18),
        ethers.parseUnits("900", 18),
        supplier.address,
        ref,
      );
    expect(await eurc.balanceOf(supplier.address)).to.equal(ethers.parseUnits("1001", 18));
  });
});
