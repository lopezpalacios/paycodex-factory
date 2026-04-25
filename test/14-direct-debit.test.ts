import { expect } from "chai";
import { ethers } from "hardhat";
import { time } from "@nomicfoundation/hardhat-network-helpers";

describe("DirectDebitMandate (14)", () => {
  it("creates, collects, cancels", async () => {
    const [debtor, creditor] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const t = await Mock.deploy("EUR Token", "EURT");
    await t.mint(debtor.address, ethers.parseUnits("1000", 18));

    const DD = await ethers.getContractFactory("DirectDebitMandate");
    const dd = await DD.deploy();

    const umr = ethers.keccak256(ethers.toUtf8Bytes("UMR-001"));
    await dd
      .connect(debtor)
      .createMandate(
        umr,
        creditor.address,
        await t.getAddress(),
        ethers.parseUnits("100", 18),
        30 * 24 * 60 * 60,
      );
    await t.connect(debtor).approve(await dd.getAddress(), ethers.MaxUint256);

    await dd.connect(creditor).collect(umr, ethers.parseUnits("50", 18));
    expect(await t.balanceOf(creditor.address)).to.equal(ethers.parseUnits("50", 18));

    await expect(dd.connect(creditor).collect(umr, ethers.parseUnits("10", 18))).to.be.revertedWith(
      "interval not elapsed",
    );

    await time.increase(31 * 24 * 60 * 60);
    await dd.connect(creditor).collect(umr, ethers.parseUnits("100", 18));
    expect(await t.balanceOf(creditor.address)).to.equal(ethers.parseUnits("150", 18));

    await dd.connect(debtor).cancel(umr);
    await expect(dd.connect(creditor).collect(umr, ethers.parseUnits("10", 18))).to.be.revertedWith(
      "inactive",
    );
  });
});
