import { expect } from "chai";
import { ethers } from "hardhat";

describe("InvoiceNFT (35)", () => {
  it("issues, transfers, settles", async () => {
    const [creditor, debtor, factor] = await ethers.getSigners();
    const Inv = await ethers.getContractFactory("InvoiceNFT");
    const inv = await Inv.deploy();

    await inv.issue(
      debtor.address,
      ethers.parseUnits("10000", 6),
      Math.floor(Date.now() / 1000) + 86400 * 30,
      ethers.keccak256(ethers.toUtf8Bytes("ipfs://Qm...")),
    );

    expect(await inv.ownerOf(1)).to.equal(creditor.address);
    await inv.transferFrom(creditor.address, factor.address, 1);
    expect(await inv.ownerOf(1)).to.equal(factor.address);

    await inv.connect(debtor).settle(1);
    await expect(inv.ownerOf(1)).to.be.revertedWithCustomError(inv, "ERC721NonexistentToken");
  });
});
