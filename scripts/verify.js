const { ethers } = require("hardhat");

async function main() {
  // Replace with your deployed contract address
  const contractAddress = process.env.CONTRACT_ADDRESS || "YOUR_CONTRACT_ADDRESS_HERE";
  
  if (contractAddress === "YOUR_CONTRACT_ADDRESS_HERE") {
    console.log("❌ Please set CONTRACT_ADDRESS in your .env file or replace it in this script");
    return;
  }

  console.log("🔍 Verifying ARMT Token contract...");
  console.log("📍 Contract Address:", contractAddress);

  try {
    // Get contract instance
    const ArmenianToken = await ethers.getContractFactory("ArmenianToken");
    const armenianToken = ArmenianToken.attach(contractAddress);

    // Verify basic contract info
    console.log("\n📋 Contract Information:");
    const name = await armenianToken.name();
    const symbol = await armenianToken.symbol();
    const totalSupply = await armenianToken.totalSupply();
    const decimals = await armenianToken.decimals();
    const owner = await armenianToken.owner();

    console.log("   Name:", name);
    console.log("   Symbol:", symbol);
    console.log("   Total Supply:", ethers.formatEther(totalSupply), "ARMT");
    console.log("   Decimals:", decimals.toString());
    console.log("   Owner:", owner);

    // Check wallet addresses
    console.log("\n💼 Wallet Addresses:");
    const publicSaleWallet = await armenianToken.publicSaleWallet();
    const charityWallet = await armenianToken.charityWallet();
    const developmentWallet = await armenianToken.developmentWallet();
    const teamAdvisorWallet = await armenianToken.teamAdvisorWallet();
    const liquidityWallet = await armenianToken.liquidityWallet();

    console.log("   Public Sale:", publicSaleWallet);
    console.log("   Charity:", charityWallet);
    console.log("   Development:", developmentWallet);
    console.log("   Team & Advisors:", teamAdvisorWallet);
    console.log("   Liquidity:", liquidityWallet);

    // Check balances
    console.log("\n💰 Token Balances:");
    const balances = await armenianToken.getAllocationBalances();
    console.log("   Public Sale:", ethers.formatEther(balances[0]), "ARMT");
    console.log("   Charity:", ethers.formatEther(balances[1]), "ARMT");
    console.log("   Development:", ethers.formatEther(balances[2]), "ARMT");
    console.log("   Team & Advisors:", ethers.formatEther(balances[3]), "ARMT");
    console.log("   Liquidity:", ethers.formatEther(balances[4]), "ARMT");

    // Check vesting info
    console.log("\n⏰ Vesting Information:");
    const vestingSchedule = await armenianToken.vestingSchedules(teamAdvisorWallet);
    const vestedAmount = await armenianToken.getVestedAmount(teamAdvisorWallet);
    const releasableAmount = await armenianToken.getReleasableAmount(teamAdvisorWallet);

    console.log("   Total Vesting:", ethers.formatEther(vestingSchedule.totalAmount), "ARMT");
    console.log("   Released:", ethers.formatEther(vestingSchedule.releasedAmount), "ARMT");
    console.log("   Currently Vested:", ethers.formatEther(vestedAmount), "ARMT");
    console.log("   Releasable Now:", ethers.formatEther(releasableAmount), "ARMT");

    // Check pause status
    console.log("\n🔒 Contract Status:");
    const isPaused = await armenianToken.paused();
    console.log("   Paused:", isPaused);

    console.log("\n✅ Contract verification completed successfully!");

  } catch (error) {
    console.error("❌ Verification failed:", error.message);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });