import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);
  const Token = await ethers.getContractFactory("BankIssuedToken");
  const token = await Token.deploy("Bank EUR", "BEUR");
  await token.waitForDeployment();
  console.log("BankIssuedToken at:", await token.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
