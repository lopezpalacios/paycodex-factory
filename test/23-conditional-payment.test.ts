import { expect } from "chai";
import { ethers } from "hardhat";

describe("ConditionalPayment (23)", () => {
  it("releases on oracle trigger", async () => {
    const [payer, payee] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const t = await Mock.deploy("USDC", "USDC");
    await t.mint(payer.address, ethers.parseUnits("1000", 6));

    const Oracle = await ethers.getContractFactory("MockTriggerOracle");
    const oracle = await Oracle.deploy();

    const CP = await ethers.getContractFactory("ConditionalPayment");
    const cp = await CP.deploy();

    await t.connect(payer).approve(await cp.getAddress(), ethers.MaxUint256);
    const id = ethers.keccak256(ethers.toUtf8Bytes("ESCROW-1"));
    const condId = ethers.keccak256(ethers.toUtf8Bytes("SHIPMENT-CONFIRMED"));
    const expiry = Math.floor(Date.now() / 1000) + 86400 * 30;

    await cp
      .connect(payer)
      .lock(
        id,
        payee.address,
        await t.getAddress(),
        ethers.parseUnits("500", 6),
        condId,
        await oracle.getAddress(),
        expiry,
      );

    await expect(cp.release(id)).to.be.revertedWith("condition not met");

    await oracle.set(condId, true);
    await cp.release(id);
    expect(await t.balanceOf(payee.address)).to.equal(ethers.parseUnits("500", 6));
  });
});
