import { expect } from "chai";
import { ethers } from "hardhat";

describe("ESGLinkedLoan (69)", () => {
  it("originate, repay with KPI-discounted spread", async () => {
    const [lender, borrower] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const t = await Mock.deploy("USDC", "USDC");
    await t.mint(lender.address, ethers.parseUnits("1000000", 6));
    await t.mint(borrower.address, ethers.parseUnits("100000", 6));

    const Oracle = await ethers.getContractFactory("MockKPIOracle");
    const oracle = await Oracle.deploy();

    const Loan = await ethers.getContractFactory("ESGLinkedLoan");
    const loan = await Loan.deploy();

    await t.connect(lender).approve(await loan.getAddress(), ethers.MaxUint256);
    const id = ethers.keccak256(ethers.toUtf8Bytes("LOAN-1"));
    const principal = ethers.parseUnits("1000000", 6);

    await loan.connect(lender).originate(
      id,
      borrower.address,
      await t.getAddress(),
      principal,
      200,
      await oracle.getAddress(), // 200 bps base spread
      Math.floor(Date.now() / 1000) + 86400 * 365,
    );
    expect(await t.balanceOf(borrower.address)).to.equal(
      principal + ethers.parseUnits("100000", 6),
    );

    // KPI miss: +50 bps -> total 250 bps -> repay = principal * 1.0250
    await oracle.set(id, 50);
    const due = await loan.computeRepayment(id);
    expect(due).to.equal((principal * 10250n) / 10000n);

    await t.connect(borrower).approve(await loan.getAddress(), ethers.MaxUint256);
    // borrower needs enough USDC for due > principal + 100k buffer
    await t.mint(borrower.address, due);
    await loan.connect(borrower).repay(id);
  });
});
