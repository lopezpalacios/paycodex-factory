import { expect } from "chai";
import { ethers } from "hardhat";

describe("MMFVault (17)", () => {
  it("deposits and redeems", async () => {
    const [user] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const usdc = await Mock.deploy("USDC", "USDC");
    await usdc.mint(user.address, ethers.parseUnits("10000", 6));

    const Vault = await ethers.getContractFactory("MMFVault");
    const vault = await Vault.deploy(await usdc.getAddress());

    await usdc.connect(user).approve(await vault.getAddress(), ethers.MaxUint256);
    await vault.connect(user).deposit(ethers.parseUnits("1000", 6), user.address);

    const shares = await vault.balanceOf(user.address);
    expect(shares).to.equal(ethers.parseUnits("1000", 6));

    await vault.connect(user).redeem(shares, user.address, user.address);
    expect(await usdc.balanceOf(user.address)).to.equal(ethers.parseUnits("10000", 6));
  });
});
