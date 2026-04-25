import { expect } from "chai";
import { ethers } from "hardhat";

describe("MemoPay (02)", () => {
  it("emits TransferWithMemo and moves funds", async () => {
    const [alice, bob] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const usdc = await Mock.deploy("USDC", "USDC");
    await usdc.mint(alice.address, ethers.parseUnits("10000", 6));

    const Memo = await ethers.getContractFactory("MemoPay");
    const memo = await Memo.deploy();

    await usdc.connect(alice).approve(await memo.getAddress(), ethers.MaxUint256);
    const ref = ethers.keccak256(ethers.toUtf8Bytes("INVOICE-2026-001"));
    await expect(
      memo
        .connect(alice)
        .transferWithMemo(await usdc.getAddress(), bob.address, ethers.parseUnits("100", 6), ref),
    ).to.emit(memo, "TransferWithMemo");
    expect(await usdc.balanceOf(bob.address)).to.equal(ethers.parseUnits("100", 6));
  });
});
