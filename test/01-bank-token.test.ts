import { expect } from "chai";
import { ethers } from "hardhat";

describe("BankIssuedToken (01)", () => {
  it("mints and transfers", async () => {
    const [bank, alice, bob] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("BankIssuedToken");
    const token = await Token.deploy("Bank USD", "BUSD");

    const M = ethers.parseUnits("1000000", 18);
    await token.mint(alice.address, M);
    expect(await token.balanceOf(alice.address)).to.equal(M);

    await token.connect(alice).transfer(bob.address, ethers.parseUnits("100", 18));
    expect(await token.balanceOf(bob.address)).to.equal(ethers.parseUnits("100", 18));
  });

  it("burns supply", async () => {
    const [bank, alice] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("BankIssuedToken");
    const token = await Token.deploy("Bank USD", "BUSD");
    await token.mint(alice.address, ethers.parseUnits("100", 18));
    await token.burn(alice.address, ethers.parseUnits("40", 18));
    expect(await token.balanceOf(alice.address)).to.equal(ethers.parseUnits("60", 18));
  });

  it("pause blocks transfers", async () => {
    const [bank, alice, bob] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("BankIssuedToken");
    const token = await Token.deploy("Bank USD", "BUSD");
    await token.mint(alice.address, ethers.parseUnits("100", 18));
    await token.pause();
    await expect(token.connect(alice).transfer(bob.address, 1n)).to.be.revertedWithCustomError(
      token,
      "EnforcedPause",
    );
  });
});
