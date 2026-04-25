import { expect } from "chai";
import { ethers } from "hardhat";
import { time } from "@nomicfoundation/hardhat-network-helpers";

describe("LetterOfCredit (39)", () => {
  it("issue, draw on compliant docs", async () => {
    const [applicant, beneficiary] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const t = await Mock.deploy("USDC", "USDC");
    await t.mint(applicant.address, ethers.parseUnits("100000", 6));

    const Oracle = await ethers.getContractFactory("MockDocsOracle");
    const oracle = await Oracle.deploy();

    const LC = await ethers.getContractFactory("LetterOfCredit");
    const lc = await LC.deploy();

    await t.connect(applicant).approve(await lc.getAddress(), ethers.MaxUint256);
    const id = ethers.keccak256(ethers.toUtf8Bytes("LC-1"));
    const expiry = (await time.latest()) + 86400 * 60;

    await lc
      .connect(applicant)
      .issue(
        id,
        beneficiary.address,
        await t.getAddress(),
        ethers.parseUnits("50000", 6),
        await oracle.getAddress(),
        expiry,
      );
    await expect(lc.connect(beneficiary).draw(id)).to.be.revertedWith("docs not compliant");

    await oracle.set(id, true);
    await lc.connect(beneficiary).draw(id);
    expect(await t.balanceOf(beneficiary.address)).to.equal(ethers.parseUnits("50000", 6));
  });
});
