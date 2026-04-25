import { expect } from "chai";
import { ethers } from "hardhat";

describe("Splitter (05)", () => {
  it("splits by basis points", async () => {
    const [funder, a, b, c] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const token = await Mock.deploy("BankUSD", "BUSD");
    await token.mint(funder.address, ethers.parseUnits("1000", 18));

    const Splitter = await ethers.getContractFactory("Splitter");
    const splitter = await Splitter.deploy(
      [a.address, b.address, c.address], [5000, 3000, 2000]
    );
    await token.connect(funder).approve(await splitter.getAddress(), ethers.parseUnits("1000", 18));
    await splitter.connect(funder).split(await token.getAddress(), ethers.parseUnits("1000", 18));

    expect(await token.balanceOf(a.address)).to.equal(ethers.parseUnits("500", 18));
    expect(await token.balanceOf(b.address)).to.equal(ethers.parseUnits("300", 18));
    expect(await token.balanceOf(c.address)).to.equal(ethers.parseUnits("200", 18));
  });

  it("rejects shares not summing to 10000", async () => {
    const [, a, b] = await ethers.getSigners();
    const Splitter = await ethers.getContractFactory("Splitter");
    await expect(
      Splitter.deploy([a.address, b.address], [4000, 4000])
    ).to.be.revertedWith("shares must sum to 10000");
  });
});
