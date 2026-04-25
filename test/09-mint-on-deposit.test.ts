import { expect } from "chai";
import { ethers } from "hardhat";

describe("MintOnDeposit (09)", () => {
  it("mints once per fiatReference", async () => {
    const [bank, customer] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("MintOnDeposit");
    const token = await Token.deploy();

    const ref = ethers.keccak256(ethers.toUtf8Bytes("CAMT054-001"));
    await token.mintOnDeposit(customer.address, ethers.parseUnits("500", 18), ref);
    expect(await token.balanceOf(customer.address)).to.equal(ethers.parseUnits("500", 18));

    await expect(token.mintOnDeposit(customer.address, 1n, ref)).to.be.revertedWith(
      "already minted for this deposit",
    );
  });
});
