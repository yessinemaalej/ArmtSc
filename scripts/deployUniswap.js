const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Starting ARMT Token with Uniswap V3 integration deployment...\n");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);
  
  // Check deployer balance
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "ETH\n");

  // Define wallet addresses for token distribution
  const walletAddresses = {
    publicSale: process.env.PUBLIC_SALE_WALLET || "0x1234567890123456789012345678901234567890",
    charity: process.env.CHARITY_WALLET || "0x2345678901234567890123456789012345678901",
    development: process.env.DEVELOPMENT_WALLET || "0x3456789012345678901234567890123456789012",
    teamAdvisor: process.env.TEAM_ADVISOR_WALLET || "0x4567890123456789012345678901234567890123",
    liquidity: process.env.LIQUIDITY_WALLET || "0x5678901234567890123456789012345678901234"
  };

  console.log("📋 Token Distribution Wallets:");
  console.log("   Public Sale:", walletAddresses.publicSale);
  console.log("   Charity:", walletAddresses.charity);
  console.log("   Development:", walletAddresses.development);
  console.log("   Team & Advisors:", walletAddresses.teamAdvisor);
  console.log("   Liquidity:", walletAddresses.liquidity);
  console.log("");

  // Deploy the contract
  console.log("⏳ Deploying ArmenianTokenUniswap contract...");
  const ArmenianTokenUniswap = await ethers.getContractFactory("ArmenianTokenUniswap");
  
  const armenianToken = await ArmenianTokenUniswap.deploy(
    walletAddresses.publicSale,
    walletAddresses.charity,
    walletAddresses.development,
    walletAddresses.teamAdvisor,
    walletAddresses.liquidity
  );

  await armenianToken.waitForDeployment();
  const contractAddress = await armenianToken.getAddress();

  console.log("✅ ArmenianTokenUniswap deployed successfully!");
  console.log("📍 Contract Address:", contractAddress);
  console.log("");

  // Verify deployment
  console.log("🔍 Verifying deployment...");
  const name = await armenianToken.name();
  const symbol = await armenianToken.symbol();
  const totalSupply = await armenianToken.totalSupply();
  const decimals = await armenianToken.decimals();

  console.log("   Token Name:", name);
  console.log("   Token Symbol:", symbol);
  console.log("   Total Supply:", ethers.formatEther(totalSupply), "ARMT");
  console.log("   Decimals:", decimals.toString());
  console.log("");

  // Check Uniswap integration
  console.log("🦄 Uniswap V3 Integration:");
  console.log("   Swap Router:", await armenianToken.SWAP_ROUTER());
  console.log("   Position Manager:", await armenianToken.POSITION_MANAGER());
  console.log("   Factory:", await armenianToken.FACTORY());
  console.log("   WETH9:", await armenianToken.WETH9());
  console.log("   Pool Fee:", await armenianToken.POOL_FEE(), "bps");
  console.log("");

  // Check allocation balances
  console.log("💼 Checking token allocations...");
  const balances = await armenianToken.getAllocationBalances();
  
  console.log("   Public Sale Balance:", ethers.formatEther(balances[0]), "ARMT");
  console.log("   Charity Balance:", ethers.formatEther(balances[1]), "ARMT");
  console.log("   Development Balance:", ethers.formatEther(balances[2]), "ARMT");
  console.log("   Team & Advisors Balance:", ethers.formatEther(balances[3]), "ARMT");
  console.log("   Liquidity Balance:", ethers.formatEther(balances[4]), "ARMT");
  console.log("");

  console.log("🎉 Deployment completed successfully!");
  console.log("");
  console.log("📝 Next Steps:");
  console.log("1. Add initial liquidity using createPoolAndAddLiquidity()");
  console.log("2. Test swapping functionality on testnet");
  console.log("3. Verify the contract on Etherscan");
  console.log("4. Set up monitoring for pool activity");
  console.log("");
  console.log("💡 Example commands:");
  console.log(`   Add Liquidity: armenianToken.createPoolAndAddLiquidity(ethers.parseEther("10"), ethers.parseEther("100000"), {value: ethers.parseEther("10")})`);
  console.log(`   Swap ETH for ARMT: armenianToken.swapETHForTokens(ethers.parseEther("1000"), Math.floor(Date.now()/1000) + 300, {value: ethers.parseEther("0.1")})`);
  console.log("");
  console.log("Contract Address:", contractAddress);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });