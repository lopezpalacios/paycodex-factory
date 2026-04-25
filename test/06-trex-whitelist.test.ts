import { expect } from "chai";
import { ethers } from "hardhat";

describe("WhitelistedToken (06)", () => {
  it("blocks transfers without identity, allows with", async () => {
    const [issuer, alice, bob] = await ethers.getSigners();
    const Reg = await ethers.getContractFactory("MockIdentityRegistry");
    const reg = await Reg.deploy();
    const Tok = await ethers.getContractFactory("WhitelistedToken");
    const tok = await Tok.deploy(await reg.getAddress());

    await reg.setVerified(alice.address, true);

    await expect(tok.connect(issuer).issue(bob.address, 1n)).to.be.revertedWithCustomError(
      tok,
      "NotVerified",
    );

    await tok.connect(issuer).issue(alice.address, ethers.parseUnits("10", 18));

    await expect(tok.connect(alice).transfer(bob.address, 1n)).to.be.revertedWithCustomError(
      tok,
      "NotVerified",
    );

    await reg.setVerified(bob.address, true);
    await tok.connect(alice).transfer(bob.address, ethers.parseUnits("3", 18));
    expect(await tok.balanceOf(bob.address)).to.equal(ethers.parseUnits("3", 18));
  });
});
