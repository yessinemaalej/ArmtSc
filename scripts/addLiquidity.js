const { ethers } = require("hardhat");

async function main() {
  console.log("💧 Adding initial liquidity to ARMT/ETH Uniswap V3 pool...\n");

  // Get contract address from environment or prompt
  const contractAddress = process.env.CONTRACT_ADDRESS || "YOUR_CONTRACT_ADDRESS_HERE";
  
  if (contractAddress === "YOUR_CONTRACT_ADDRESS_HERE") {
    console.log("❌ Please set CONTRACT_ADDRESS in your .env file");
    return;
  }

  const [deployer] = await ethers.getSigners();
  console.log("📝 Adding liquidity with account:", deployer.address);
  
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "ETH\n");

  // Get contract instance
  const ArmenianTokenUniswap = await ethers.getContractFactory("ArmenianTokenUniswap");
  const armenianToken = ArmenianTokenUniswap.attach(contractAddress);

  // Check if liquidity already added
  const liquidityAdded = await armenianToken.liquidityAdded();
  if (liquidityAdded) {
    console.log("⚠️  Liquidity already added to this contract");
    return;
  }

  // Define liquidity amounts
  const ethAmount = ethers.parseEther("5"); // 5 ETH
  const tokenAmount = ethers.parseEther("50000"); // 50,000 ARMT (1 ETH = 10,000 ARMT)

  console.log("📊 Liquidity Parameters:");
  console.log("   ETH Amount:", ethers.formatEther(ethAmount), "ETH");
  console.log("   ARMT Amount:", ethers.formatEther(tokenAmount), "ARMT");
  console.log("   Initial Price: 1 ETH = 10,000 ARMT");
  console.log("");

  // Check contract token balance
  const contractBalance = await armenianToken.balanceOf(contractAddress);
  console.log("💼 Contract ARMT Balance:", ethers.formatEther(contractBalance), "ARMT");
  
  if (contractBalance < tokenAmount) {
    console.log("❌ Insufficient ARMT balance in contract");
    console.log("💡 Transfer ARMT tokens to the contract first");
    return;
  }

  try {
    console.log("⏳ Creating pool and adding liquidity...");
    
    const tx = await armenianToken.createPoolAndAddLiquidity(
      ethAmount,
      tokenAmount,
      {
        value: ethAmount,
        gasLimit: 3000000 // High gas limit for complex transaction
      }
    );

    console.log("📝 Transaction hash:", tx.hash);
    console.log("⏳ Waiting for confirmation...");
    
    const receipt = await tx.wait();
    console.log("✅ Transaction confirmed in block:", receipt.blockNumber);

    // Get pool information
    const poolInfo = await armenianToken.getPoolInfo();
    console.log("\n🦄 Pool Information:");
    console.log("   Pool Address:", poolInfo.pool);
    console.log("   Current Price (sqrtPriceX96):", poolInfo.sqrtPriceX96.toString());
    console.log("   Current Tick:", poolInfo.tick.toString());

    // Get liquidity token ID
    const liquidityTokenId = await armenianToken.liquidityTokenId();
    console.log("   Liquidity NFT Token ID:", liquidityTokenId.toString());

    console.log("\n🎉 Liquidity added successfully!");
    console.log("💡 You can now test swapping functions");

  } catch (error) {
    console.error("❌ Failed to add liquidity:", error.message);
    
    if (error.message.includes("insufficient funds")) {
      console.log("💡 Make sure you have enough ETH for gas and liquidity");
    } else if (error.message.includes("execution reverted")) {
      console.log("💡 Check that all requirements are met (token balance, approvals, etc.)");
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });