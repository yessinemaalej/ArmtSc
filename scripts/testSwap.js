const { ethers } = require("hardhat");

async function main() {
  console.log("🔄 Testing ARMT token swaps on Uniswap V3...\n");

  const contractAddress = process.env.CONTRACT_ADDRESS || "YOUR_CONTRACT_ADDRESS_HERE";
  
  if (contractAddress === "YOUR_CONTRACT_ADDRESS_HERE") {
    console.log("❌ Please set CONTRACT_ADDRESS in your .env file");
    return;
  }

  const [deployer, user1] = await ethers.getSigners();
  console.log("📝 Testing swaps with accounts:");
  console.log("   Deployer:", deployer.address);
  console.log("   User1:", user1.address);
  console.log("");

  // Get contract instance
  const ArmenianTokenUniswap = await ethers.getContractFactory("ArmenianTokenUniswap");
  const armenianToken = ArmenianTokenUniswap.attach(contractAddress);

  // Check if liquidity exists
  const liquidityAdded = await armenianToken.liquidityAdded();
  if (!liquidityAdded) {
    console.log("❌ No liquidity found. Please add liquidity first using addLiquidity.js");
    return;
  }

  console.log("✅ Liquidity pool exists, proceeding with swap tests...\n");

  // Test 1: Swap ETH for ARMT
  console.log("🔄 Test 1: Swapping ETH for ARMT tokens");
  const ethToSwap = ethers.parseEther("0.1"); // 0.1 ETH
  const deadline = Math.floor(Date.now() / 1000) + 300; // 5 minutes from now

  try {
    // Get estimated output
    const estimatedOutput = await armenianToken.getAmountOut(
      await armenianToken.WETH9(),
      contractAddress,
      ethToSwap
    );
    
    console.log("   Input: 0.1 ETH");
    console.log("   Estimated Output:", ethers.formatEther(estimatedOutput), "ARMT");
    
    // Set minimum output with 5% slippage
    const minOutput = (estimatedOutput * 95n) / 100n;
    console.log("   Minimum Output (5% slippage):", ethers.formatEther(minOutput), "ARMT");

    // Check user balance before
    const userBalanceBefore = await armenianToken.balanceOf(user1.address);
    console.log("   User ARMT balance before:", ethers.formatEther(userBalanceBefore), "ARMT");

    // Execute swap
    console.log("   ⏳ Executing swap...");
    const swapTx = await armenianToken.connect(user1).swapETHForTokens(
      minOutput,
      deadline,
      { value: ethToSwap, gasLimit: 300000 }
    );

    const receipt = await swapTx.wait();
    console.log("   ✅ Swap completed! Gas used:", receipt.gasUsed.toString());

    // Check balance after
    const userBalanceAfter = await armenianToken.balanceOf(user1.address);
    const tokensReceived = userBalanceAfter - userBalanceBefore;
    console.log("   User ARMT balance after:", ethers.formatEther(userBalanceAfter), "ARMT");
    console.log("   Tokens received:", ethers.formatEther(tokensReceived), "ARMT");
    console.log("");

    // Test 2: Swap ARMT for ETH
    console.log("🔄 Test 2: Swapping ARMT tokens for ETH");
    const tokensToSwap = tokensReceived / 2n; // Swap half of received tokens
    
    console.log("   Input:", ethers.formatEther(tokensToSwap), "ARMT");
    
    // Get estimated ETH output
    const estimatedETHOutput = await armenianToken.getAmountOut(
      contractAddress,
      await armenianToken.WETH9(),
      tokensToSwap
    );
    
    console.log("   Estimated ETH Output:", ethers.formatEther(estimatedETHOutput), "ETH");
    
    const minETHOutput = (estimatedETHOutput * 95n) / 100n;
    console.log("   Minimum ETH Output (5% slippage):", ethers.formatEther(minETHOutput), "ETH");

    // Check ETH balance before
    const ethBalanceBefore = await ethers.provider.getBalance(user1.address);
    console.log("   User ETH balance before:", ethers.formatEther(ethBalanceBefore), "ETH");

    // Execute reverse swap
    console.log("   ⏳ Executing reverse swap...");
    const reverseSwapTx = await armenianToken.connect(user1).swapTokensForETH(
      tokensToSwap,
      minETHOutput,
      deadline,
      { gasLimit: 300000 }
    );

    const reverseReceipt = await reverseSwapTx.wait();
    console.log("   ✅ Reverse swap completed! Gas used:", reverseReceipt.gasUsed.toString());

    // Check balances after
    const ethBalanceAfter = await ethers.provider.getBalance(user1.address);
    const finalTokenBalance = await armenianToken.balanceOf(user1.address);
    
    console.log("   User ETH balance after:", ethers.formatEther(ethBalanceAfter), "ETH");
    console.log("   User ARMT balance after:", ethers.formatEther(finalTokenBalance), "ARMT");
    console.log("");

    // Summary
    console.log("📊 Swap Test Summary:");
    console.log("   ✅ ETH → ARMT swap successful");
    console.log("   ✅ ARMT → ETH swap successful");
    console.log("   💰 Final user ARMT balance:", ethers.formatEther(finalTokenBalance), "ARMT");
    console.log("   🎉 All swap tests passed!");

  } catch (error) {
    console.error("❌ Swap test failed:", error.message);
    
    if (error.message.includes("insufficient liquidity")) {
      console.log("💡 Pool may not have enough liquidity for this swap size");
    } else if (error.message.includes("Too little received")) {
      console.log("💡 Try increasing slippage tolerance or reducing swap amount");
    } else if (error.message.includes("Transaction expired")) {
      console.log("💡 Transaction took too long, try increasing deadline");
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });