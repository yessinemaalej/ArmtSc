import React, { useState, useEffect } from 'react';
import { ArrowUpDown, Loader2, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react';

interface UniswapInterfaceProps {
  contractAddress?: string;
}

const UniswapInterface: React.FC<UniswapInterfaceProps> = ({ contractAddress }) => {
  const [swapDirection, setSwapDirection] = useState<'ethToToken' | 'tokenToEth'>('ethToToken');
  const [inputAmount, setInputAmount] = useState('');
  const [outputAmount, setOutputAmount] = useState('');
  const [slippage, setSlippage] = useState('0.5');
  const [deadline, setDeadline] = useState('20');
  const [isLoading, setIsLoading] = useState(false);
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(false);
  const [account, setAccount] = useState('');

  // Mock data for demonstration
  const mockPoolData = {
    totalLiquidity: '125,000 ETH',
    volume24h: '45,230 ETH',
    fees24h: '135.69 ETH',
    currentPrice: '1 ETH = 10,000 ARMT'
  };

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
        setConnected(true);
        setError('');
      } catch (err) {
        setError('Failed to connect wallet');
      }
    } else {
      setError('MetaMask not detected');
    }
  };

  const estimateOutput = async () => {
    if (!inputAmount || !contractAddress) return;
    
    // Mock estimation - in real implementation, call contract's getAmountOut
    const input = parseFloat(inputAmount);
    if (swapDirection === 'ethToToken') {
      const estimated = input * 10000 * 0.997; // Apply 0.3% fee
      setOutputAmount(estimated.toFixed(2));
    } else {
      const estimated = (input / 10000) * 0.997;
      setOutputAmount(estimated.toFixed(6));
    }
  };

  const executeSwap = async () => {
    if (!connected || !inputAmount) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      // Mock transaction - in real implementation, call contract functions
      await new Promise(resolve => setTimeout(resolve, 3000));
      setTxHash('0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef');
      setInputAmount('');
      setOutputAmount('');
    } catch (err) {
      setError('Swap failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const flipSwapDirection = () => {
    setSwapDirection(swapDirection === 'ethToToken' ? 'tokenToEth' : 'ethToToken');
    setInputAmount('');
    setOutputAmount('');
  };

  useEffect(() => {
    estimateOutput();
  }, [inputAmount, swapDirection]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Uniswap V3 Trading</h3>
        {!connected ? (
          <button
            onClick={connectWallet}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Connect Wallet
          </button>
        ) : (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
          </div>
        )}
      </div>

      {/* Pool Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {Object.entries(mockPoolData).map(([key, value]) => (
          <div key={key} className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              {key.replace(/([A-Z])/g, ' $1').replace(/24h/, '24H')}
            </div>
            <div className="text-sm font-semibold text-gray-900">{value}</div>
          </div>
        ))}
      </div>

      {/* Swap Interface */}
      <div className="space-y-4">
        {/* Input */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">From</span>
            <span className="text-sm text-gray-500">Balance: --</span>
          </div>
          <div className="flex items-center space-x-3">
            <input
              type="number"
              value={inputAmount}
              onChange={(e) => setInputAmount(e.target.value)}
              placeholder="0.0"
              className="flex-1 bg-transparent text-2xl font-semibold text-gray-900 placeholder-gray-400 border-none outline-none"
            />
            <div className="flex items-center space-x-2 bg-white rounded-lg px-3 py-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full"></div>
              <span className="font-medium">
                {swapDirection === 'ethToToken' ? 'ETH' : 'ARMT'}
              </span>
            </div>
          </div>
        </div>

        {/* Swap Direction Button */}
        <div className="flex justify-center">
          <button
            onClick={flipSwapDirection}
            className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
          >
            <ArrowUpDown className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Output */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">To</span>
            <span className="text-sm text-gray-500">Balance: --</span>
          </div>
          <div className="flex items-center space-x-3">
            <input
              type="number"
              value={outputAmount}
              readOnly
              placeholder="0.0"
              className="flex-1 bg-transparent text-2xl font-semibold text-gray-900 placeholder-gray-400 border-none outline-none"
            />
            <div className="flex items-center space-x-2 bg-white rounded-lg px-3 py-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full"></div>
              <span className="font-medium">
                {swapDirection === 'ethToToken' ? 'ARMT' : 'ETH'}
              </span>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-gray-600">Slippage:</span>
              <input
                type="number"
                value={slippage}
                onChange={(e) => setSlippage(e.target.value)}
                className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                step="0.1"
                min="0.1"
                max="50"
              />
              <span className="text-gray-600">%</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-600">Deadline:</span>
              <input
                type="number"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                min="1"
              />
              <span className="text-gray-600">min</span>
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <button
          onClick={executeSwap}
          disabled={!connected || !inputAmount || isLoading}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Swapping...</span>
            </div>
          ) : !connected ? (
            'Connect Wallet'
          ) : !inputAmount ? (
            'Enter Amount'
          ) : (
            `Swap ${swapDirection === 'ethToToken' ? 'ETH for ARMT' : 'ARMT for ETH'}`
          )}
        </button>

        {/* Status Messages */}
        {error && (
          <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <span className="text-red-700">{error}</span>
          </div>
        )}

        {txHash && (
          <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-green-700">Swap successful!</span>
            <a
              href={`https://etherscan.io/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
            >
              <span>View</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>

      {/* Contract Integration Code */}
      <div className="mt-6 p-4 bg-gray-900 rounded-lg">
        <h4 className="text-white font-medium mb-2">Integration Example:</h4>
        <pre className="text-green-400 text-xs overflow-x-auto">
{`// Swap ETH for ARMT
const swapETHForTokens = async () => {
  const contract = new ethers.Contract(contractAddress, abi, signer);
  const deadline = Math.floor(Date.now() / 1000) + 1200; // 20 minutes
  const minOutput = ethers.parseEther("9500"); // 5% slippage
  
  const tx = await contract.swapETHForTokens(
    minOutput,
    deadline,
    { value: ethers.parseEther("1") }
  );
  
  await tx.wait();
};

// Swap ARMT for ETH
const swapTokensForETH = async () => {
  const contract = new ethers.Contract(contractAddress, abi, signer);
  const deadline = Math.floor(Date.now() / 1000) + 1200;
  const tokenAmount = ethers.parseEther("10000");
  const minETHOutput = ethers.parseEther("0.95"); // 5% slippage
  
  const tx = await contract.swapTokensForETH(
    tokenAmount,
    minETHOutput,
    deadline
  );
  
  await tx.wait();
};`}
        </pre>
      </div>
    </div>
  );
};

export default UniswapInterface;