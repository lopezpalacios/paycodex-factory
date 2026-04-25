import { expect } from "chai";
import { ethers } from "hardhat";

describe("PermitDemo (04)", () => {
  it("permits + transfers in one tx", async () => {
    const [owner, spender, recipient] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("MockERC20Permit");
    const token = await Token.deploy();
    await token.mint(owner.address, ethers.parseUnits("1000", 18));

    const Permit = await ethers.getContractFactory("PermitDemo");
    const permit = await Permit.deploy();

    const amount = ethers.parseUnits("100", 18);
    const deadline = Math.floor(Date.now() / 1000) + 3600;
    const nonce = await token.nonces(owner.address);
    const name = await token.name();
    const chainId = (await ethers.provider.getNetwork()).chainId;

    const domain = { name, version: "1", chainId, verifyingContract: await token.getAddress() };
    const types = {
      Permit: [
        { name: "owner", type: "address" },
        { name: "spender", type: "address" },
        { name: "value", type: "uint256" },
        { name: "nonce", type: "uint256" },
        { name: "deadline", type: "uint256" },
      ],
    };
    const value = {
      owner: owner.address,
      spender: await permit.getAddress(),
      value: amount,
      nonce,
      deadline,
    };
    const sig = await owner.signTypedData(domain, types, value);
    const { v, r, s } = ethers.Signature.from(sig);

    await permit
      .connect(spender)
      .permitAndTransfer(
        await token.getAddress(),
        owner.address,
        recipient.address,
        amount,
        deadline,
        v,
        r,
        s,
      );

    expect(await token.balanceOf(recipient.address)).to.equal(amount);
  });
});
