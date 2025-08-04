require("dotenv").config();
const hre = require("hardhat");
const { ethers } = hre;
const axios = require("axios");

async function main() {
  const [deployer] = await ethers.getSigners();
  const charityWallet = "0x5E923D41F00663725024C52A9C4e1caE205132B3"; // test address

  const Factory = await ethers.getContractFactory("ArmenianToken");
  const deployTx = await Factory.getDeployTransaction(charityWallet);

  const estimatedGas = await ethers.provider.estimateGas({
    from: deployer.address,
    data: deployTx.data,
  });

  console.log(`📦 Estimated gas: ${estimatedGas.toString()} units`);

  // ✅ Use Ethers.js provider method for gas price
  const gasPrice = await ethers.provider.getFeeData().then(data => data.gasPrice);
  const gasPriceGwei = ethers.formatUnits(gasPrice, "gwei");
  console.log(`⛽ Gas price: ${gasPriceGwei} Gwei`);

  const totalGasETH = gasPrice*(estimatedGas);
  const totalGasETHFormatted = ethers.formatEther(totalGasETH);
  console.log(`💰 Deployment cost: ${totalGasETHFormatted} ETH`);
  const newOwner = "0x5E923D41F00663725024C52A9C4e1caE205132B3"; // replace with target
  const estimateGas = await token.estimateGas.transferOwnership(newOwner);

  console.log(`🔁 transferOwnership gas: ${estimateGas.toString()} units`);
  // Fetch ETH price
  const res = await axios.get(
    "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd"
  );
  const ethPrice = res.data.ethereum.usd;

  const totalUSD = parseFloat(totalGasETHFormatted) * ethPrice;
  console.log(`💵 Estimated cost in USD: ~$${totalUSD.toFixed(2)}`);
}

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
