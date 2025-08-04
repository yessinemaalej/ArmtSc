# Armenian Token (ARMT) Smart Contract with Uniswap V3 Integration

A secure and feature-rich ERC-20 token built with OpenZeppelin contracts, featuring token vesting, pausable functionality, comprehensive allocation management, and native Uniswap V3 integration for decentralized trading.

## 🚀 Features

### Core Token Features
- **ERC-20 Standard**: Full compliance with ERC-20 token standard
- **OpenZeppelin Security**: Built using battle-tested OpenZeppelin contracts
- **Token Vesting**: 24-month linear vesting for team & advisors with 6-month cliff
- **Pausable**: Emergency pause/unpause functionality
- **Ownable**: Secure ownership controls
- **Token Recovery**: Emergency recovery of accidentally sent tokens
- **Allocation Tracking**: Built-in functions to track token distribution

### Uniswap V3 Integration
- **Native DEX Integration**: Built-in Uniswap V3 router integration
- **Liquidity Management**: Functions to create pools and manage liquidity positions
- **Automated Swapping**: ETH ⇄ ARMT swapping with slippage protection
- **Price Estimation**: Built-in functions for swap amount estimation
- **WETH Handling**: Automatic ETH wrapping/unwrapping for Uniswap compatibility
- **Emergency Controls**: Owner-only functions for stuck token recovery

## 📊 Token Specifications

- **Name**: Armenian Token
- **Symbol**: ARMT
- **Decimals**: 18
- **Total Supply**: 1,000,000,000 ARMT (1 Billion tokens)
- **Standard**: ERC-20 (OpenZeppelin)
- **Uniswap Version**: V3 (0.3% fee tier)

## 💰 Token Allocation

| Category | Percentage | Amount | Vesting |
|----------|------------|--------|---------|
| Public Sale | 40% | 400,000,000 ARMT | Immediate |
| Charity Reserve | 25% | 250,000,000 ARMT | Immediate |
| Development | 15% | 150,000,000 ARMT | Immediate |
| Team & Advisors | 10% | 100,000,000 ARMT | 24 months linear, 6 months cliff |
| Liquidity Pool | 10% | 100,000,000 ARMT | Immediate |

## 🛠 Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Copy environment file:
```bash
cp .env.example .env
```

4. Configure your `.env` file with:
   - Private key for deployment
   - RPC URLs for target networks
   - API keys for contract verification
   - Wallet addresses for token distribution

## 🔧 Development

### Compile Contracts
```bash
npx hardhat compile
```

### Run Tests
```bash
npx hardhat test
```

### Run Tests with Gas Report
```bash
REPORT_GAS=true npx hardhat test
```

### Local Development
```bash
# Start local Hardhat network
npx hardhat node

# Deploy to local network (in another terminal)
npx hardhat run scripts/deployUniswap.js --network localhost
```

## 🚀 Deployment

### Deploy to Testnet (Sepolia)
```bash
# Deploy contract with Uniswap integration
npx hardhat run scripts/deployUniswap.js --network sepolia

# Add initial liquidity
export CONTRACT_ADDRESS=0x...
npx hardhat run scripts/addLiquidity.js --network sepolia

# Test swapping functionality
npx hardhat run scripts/testSwap.js --network sepolia
```

### Deploy to Mainnet
```bash
npx hardhat run scripts/deployUniswap.js --network mainnet
```

### Verify Contract
After deployment, verify on Etherscan:
```bash
npx hardhat verify --network sepolia CONTRACT_ADDRESS "PUBLIC_SALE_WALLET" "CHARITY_WALLET" "DEVELOPMENT_WALLET" "TEAM_ADVISOR_WALLET" "LIQUIDITY_WALLET"
```

## 🦄 Uniswap V3 Integration

### Contract Addresses (Ethereum Mainnet)
- **Swap Router**: `0xE592427A0AEce92De3Edee1F18E0157C05861564`
- **Position Manager**: `0xC36442b4a4522E871399CD717aBDD847Ab11FE88`
- **Factory**: `0x1F98431c8aD98523631AE4a59f267346ea31F984`
- **WETH9**: `0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2`

### Pool Configuration
- **Fee Tier**: 0.3% (3000 basis points)
- **Tick Spacing**: 60
- **Initial Price**: 1 ETH = 10,000 ARMT (adjustable)

### Key Uniswap Functions

#### Liquidity Management
```solidity
// Create pool and add initial liquidity
function createPoolAndAddLiquidity(uint256 ethAmount, uint256 tokenAmount) external payable onlyOwner

// Increase existing liquidity position
function increaseLiquidity(uint256 ethAmount, uint256 tokenAmount) external payable onlyOwner
```

#### Trading Functions
```solidity
// Swap ETH for ARMT tokens
function swapETHForTokens(uint256 amountOutMinimum, uint256 deadline) external payable returns (uint256)

// Swap ARMT tokens for ETH
function swapTokensForETH(uint256 amountIn, uint256 amountOutMinimum, uint256 deadline) external returns (uint256)

// Get estimated output amount
function getAmountOut(address tokenIn, address tokenOut, uint256 amountIn) external view returns (uint256)
```

## 📋 Usage Examples

### Adding Liquidity
```javascript
const armenianToken = await ethers.getContractAt("ArmenianTokenUniswap", contractAddress);

// Add 5 ETH + 50,000 ARMT as liquidity
await armenianToken.createPoolAndAddLiquidity(
  ethers.parseEther("5"),      // ETH amount
  ethers.parseEther("50000"),  // ARMT amount
  { value: ethers.parseEther("5") }
);
```

### Swapping Tokens
```javascript
// Swap 0.1 ETH for ARMT
const deadline = Math.floor(Date.now() / 1000) + 300; // 5 minutes
const minOutput = ethers.parseEther("950"); // 5% slippage tolerance

await armenianToken.swapETHForTokens(
  minOutput,
  deadline,
  { value: ethers.parseEther("0.1") }
);

// Swap 1000 ARMT for ETH
await armenianToken.swapTokensForETH(
  ethers.parseEther("1000"),
  ethers.parseEther("0.095"), // 5% slippage
  deadline
);
```

### Price Estimation
```javascript
// Estimate ARMT output for 1 ETH input
const estimatedOutput = await armenianToken.getAmountOut(
  WETH_ADDRESS,
  CONTRACT_ADDRESS,
  ethers.parseEther("1")
);
```

## 🧪 Testing

The contract includes comprehensive tests covering:
- Deployment and initial state
- Token distribution and vesting
- Uniswap pool creation and liquidity management
- Swap functionality with various scenarios
- Access control and security features
- Edge cases and error conditions

Run tests with:
```bash
npx hardhat test
```

## 🔒 Security Features

1. **OpenZeppelin Contracts**: Uses audited and battle-tested contracts
2. **Reentrancy Protection**: Built-in protection against reentrancy attacks
3. **Access Control**: Owner-only functions for critical operations
4. **Pausable**: Emergency stop functionality
5. **Input Validation**: Comprehensive input validation and error handling
6. **Slippage Protection**: Built-in slippage tolerance for all swaps
7. **Deadline Protection**: Transaction deadline enforcement

## 🎨 Frontend Integration

A React component is provided for easy frontend integration:

```tsx
import UniswapInterface from './components/UniswapInterface';

function App() {
  return (
    <UniswapInterface contractAddress="0x..." />
  );
}
```

The component includes:
- Wallet connection (MetaMask)
- Swap interface with slippage controls
- Real-time price estimation
- Transaction status tracking
- Pool statistics display

## 📝 License

This project is licensed under the MIT License.

## ⚠️ Important Notes

1. **Replace Placeholder Addresses**: Before mainnet deployment, replace all placeholder wallet addresses in the `.env` file with actual addresses
2. **Private Key Security**: Never commit your private key to version control
3. **Test Thoroughly**: Always test on testnets before mainnet deployment
4. **Audit Recommended**: Consider a professional audit before mainnet deployment
5. **Gas Optimization**: The contract is optimized for gas efficiency while maintaining security
6. **Uniswap V3 Complexity**: Understand Uniswap V3 mechanics before deploying to mainnet
7. **Liquidity Management**: Monitor and manage liquidity positions actively

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the repository.

## 🔗 Useful Links

- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/4.x/)
- [Uniswap V3 Documentation](https://docs.uniswap.org/contracts/v3/overview)
- [Hardhat Documentation](https://hardhat.org/docs)
- [Etherscan](https://etherscan.io/)
- [Uniswap Interface](https://app.uniswap.org/)