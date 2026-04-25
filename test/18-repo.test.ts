import { expect } from "chai";
import { ethers } from "hardhat";
import { time } from "@nomicfoundation/hardhat-network-helpers";

describe("Repo (18)", () => {
  it("opens, closes with fee, returns security", async () => {
    const [borrower, lender] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const sec = await Mock.deploy("BondTok", "BOND");
    const cash = await Mock.deploy("USDC", "USDC");

    await sec.mint(borrower.address, ethers.parseUnits("100", 18));
    await cash.mint(lender.address, ethers.parseUnits("90000", 6));
    await cash.mint(borrower.address, ethers.parseUnits("100", 6)); // fee budget

    const Repo = await ethers.getContractFactory("Repo");
    const repo = await Repo.deploy();

    await sec.connect(borrower).approve(await repo.getAddress(), ethers.MaxUint256);
    await cash.connect(lender).approve(await repo.getAddress(), ethers.MaxUint256);
    await cash.connect(borrower).approve(await repo.getAddress(), ethers.MaxUint256);

    const id = ethers.keccak256(ethers.toUtf8Bytes("REPO-1"));
    const maturity = (await time.latest()) + 86400 * 7;

    await repo.connect(borrower).open(
      id,
      lender.address,
      await sec.getAddress(),
      ethers.parseUnits("100", 18),
      await cash.getAddress(),
      ethers.parseUnits("90000", 6),
      ethers.parseUnits("90", 6), // fee
      maturity,
    );
    expect(await cash.balanceOf(borrower.address)).to.equal(ethers.parseUnits("90100", 6));
    expect(await sec.balanceOf(await repo.getAddress())).to.equal(ethers.parseUnits("100", 18));

    await time.increaseTo(maturity);
    await repo.connect(borrower).close(id);
    expect(await sec.balanceOf(borrower.address)).to.equal(ethers.parseUnits("100", 18));
    expect(await cash.balanceOf(lender.address)).to.equal(ethers.parseUnits("90090", 6));
  });
});
