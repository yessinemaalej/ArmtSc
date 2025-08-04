const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Starting ArmenianToken (ARMT) Token deployment...\n");

  const [deployer] = await ethers.getSigners();
  console.log("📝 Deployer Address:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Deployer Balance:", ethers.formatEther(balance), "ETH\n");

  // Replace this with your real charity wallet before deploying to production
  const charityWallet = process.env.CHARITY_WALLET || "0x63d3454b04e40a319af6de6b2b3f361b637b9181";
  console.log("🎯 Charity Wallet:", charityWallet);

  // Deploy the ArmenianToken contract
  const ArmenianToken = await ethers.getContractFactory("ArmenianToken");
  const armenianCoin = await ArmenianToken.deploy(charityWallet);
  await armenianCoin.waitForDeployment()

  const tokenAddress = await armenianCoin.getAddress();
  console.log("\n✅ Deployment Successful!");
  console.log("📍 Token Address:", tokenAddress);

  // Check and log token metadata
  const name = await armenianCoin.name();
  const symbol = await armenianCoin.symbol();
  const totalSupply = await armenianCoin.totalSupply();

  console.log("\n🔎 Token Details:");
  console.log("   Name:", name);
  console.log("   Symbol:", symbol);
  console.log("   Total Supply:", ethers.formatEther(totalSupply), "ARMT");

  console.log("\n🎉 Deployment finished.\n");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Deployment Failed:", err);
    process.exit(1);
  });

