import { expect } from "chai";
import { ethers } from "hardhat";

describe("BatchPayout (03)", () => {
  it("disburses to many recipients in one tx", async () => {
    const [employer, ...workers] = await ethers.getSigners();
    const recipients = workers.slice(0, 5).map((w) => w.address);
    const amounts = recipients.map((_, i) => ethers.parseUnits(String(100 + i * 10), 18));
    const total = amounts.reduce((a, b) => a + b, 0n);

    const Mock = await ethers.getContractFactory("MockERC20");
    const token = await Mock.deploy("BankEUR", "BEUR");
    await token.mint(employer.address, total);

    const Batch = await ethers.getContractFactory("BatchPayout");
    const batch = await Batch.deploy();
    await token.connect(employer).approve(await batch.getAddress(), total);
    await batch.connect(employer).batchTransfer(await token.getAddress(), recipients, amounts);

    for (let i = 0; i < recipients.length; i++) {
      expect(await token.balanceOf(recipients[i])).to.equal(amounts[i]);
    }
  });
});
