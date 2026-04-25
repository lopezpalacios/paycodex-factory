import { expect } from "chai";
import { ethers } from "hardhat";
import { time } from "@nomicfoundation/hardhat-network-helpers";

describe("RecurringPayer (13)", () => {
  it("executes scheduled transfer with session key + interval", async () => {
    const [owner, sessionKey, recipient] = await ethers.getSigners();
    const Mock = await ethers.getContractFactory("MockERC20");
    const t = await Mock.deploy("USDC", "USDC");
    await t.mint(owner.address, ethers.parseUnits("1000", 6));

    const RP = await ethers.getContractFactory("RecurringPayer");
    const rp = await RP.deploy();
    await t.connect(owner).approve(await rp.getAddress(), ethers.MaxUint256);

    await rp.setSessionKey(sessionKey.address, true);
    const id = ethers.keccak256(ethers.toUtf8Bytes("RECUR-1"));
    await rp.setSchedule(id, {
      token: await t.getAddress(),
      recipient: recipient.address,
      amount: ethers.parseUnits("10", 6),
      intervalSeconds: 7 * 86400,
      lastExecuted: 0,
      active: true,
    });

    await rp.connect(sessionKey).execute(id);
    expect(await t.balanceOf(recipient.address)).to.equal(ethers.parseUnits("10", 6));

    await expect(rp.connect(sessionKey).execute(id)).to.be.revertedWithCustomError(rp, "TooEarly");

    await time.increase(8 * 86400);
    await rp.connect(sessionKey).execute(id);
    expect(await t.balanceOf(recipient.address)).to.equal(ethers.parseUnits("20", 6));
  });
});
