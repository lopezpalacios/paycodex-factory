import { expect } from "chai";
import { ethers } from "hardhat";

describe("RedeemableDeposit (08)", () => {
  it("mint + redeem emits event", async () => {
    const [bank, user] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("RedeemableDeposit");
    const token = await Token.deploy();
    await token.connect(bank).mint(user.address, ethers.parseUnits("1000", 18));

    const dest = ethers.keccak256(ethers.toUtf8Bytes("DE89370400440532013000"));
    await expect(token.connect(user).redeem(ethers.parseUnits("400", 18), dest)).to.emit(
      token,
      "RedeemRequested",
    );
    expect(await token.balanceOf(user.address)).to.equal(ethers.parseUnits("600", 18));
  });
});
