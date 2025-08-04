import React, { useState, useEffect } from 'react';
import { 
  ArrowUpDown, 
  Loader2, 
  AlertCircle, 
  CheckCircle, 
  ExternalLink,
  Settings,
  Info,
  TrendingUp,
  DollarSign
} from 'lucide-react';

interface SwapInterfaceProps {
  contractAddress?: string;
}

const SwapInterface: React.FC<SwapInterfaceProps> = ({ contractAddress }) => {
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
  const [showSettings, setShowSettings] = useState(false);
  const [priceImpact, setPriceImpact] = useState('0.01');

  // Enhanced mock data
  const poolData = {
    totalLiquidity: '125,000 ETH',
    volume24h: '45,230 ETH',
    fees24h: '135.69 ETH',
    currentPrice: '1 ETH = 10,000 ARMT',
    priceChange24h: '+2.34%',
    tvl: '$245M',
    apr: '12.5%'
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
    
    const input = parseFloat(inputAmount);
    if (swapDirection === 'ethToToken') {
      const estimated = input * 10000 * 0.997; // Apply 0.3% fee
      setOutputAmount(estimated.toFixed(2));
      setPriceImpact((input * 0.1).toFixed(2)); // Mock price impact
    } else {
      const estimated = (input / 10000) * 0.997;
      setOutputAmount(estimated.toFixed(6));
      setPriceImpact((input * 0.00001).toFixed(2));
    }
  };

  const executeSwap = async () => {
    if (!connected || !inputAmount) return;
    
    setIsLoading(true);
    setError('');
    setTxHash('');
    
    try {
      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 3000));
      const mockTxHash = '0x' + Math.random().toString(16).substr(2, 64);
      setTxHash(mockTxHash);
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
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-6 h-6 text-white" />
            <h3 className="text-xl font-bold text-white">ARMT DEX Trading</h3>
          </div>
          {!connected ? (
            <button
              onClick={connectWallet}
              className="px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Connect Wallet
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-white text-sm">
                {account.slice(0, 6)}...{account.slice(-4)}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="p-6">
        {/* Pool Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              Current Price
            </div>
            <div className="text-sm font-semibold text-gray-900">{poolData.currentPrice}</div>
            <div className="text-xs text-green-600">{poolData.priceChange24h}</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-4">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              24H Volume
            </div>
            <div className="text-sm font-semibold text-gray-900">{poolData.volume24h}</div>
            <div className="text-xs text-gray-500">+15.2%</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              TVL
            </div>
            <div className="text-sm font-semibold text-gray-900">{poolData.tvl}</div>
            <div className="text-xs text-gray-500">Total Value Locked</div>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              APR
            </div>
            <div className="text-sm font-semibold text-gray-900">{poolData.apr}</div>
            <div className="text-xs text-gray-500">Liquidity Rewards</div>
          </div>
        </div>

        {/* Swap Interface */}
        <div className="space-y-4">
          {/* Settings Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <div className="bg-gray-50 rounded-xl p-4 space-y-4">
              <h4 className="font-medium text-gray-900">Swap Settings</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Slippage Tolerance
                  </label>
                  <div className="flex space-x-2">
                    {['0.1', '0.5', '1.0'].map((value) => (
                      <button
                        key={value}
                        onClick={() => setSlippage(value)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          slippage === value
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {value}%
                      </button>
                    ))}
                    <input
                      type="number"
                      value={slippage}
                      onChange={(e) => setSlippage(e.target.value)}
                      className="w-16 px-2 py-1 border border-gray-300 rounded text-center text-sm"
                      step="0.1"
                      min="0.1"
                      max="50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transaction Deadline
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="w-20 px-3 py-1 border border-gray-300 rounded text-center"
                      min="1"
                    />
                    <span className="text-sm text-gray-600">minutes</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* From Token */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">From</span>
              <span className="text-sm text-gray-500">Balance: {connected ? '2.45' : '--'}</span>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="number"
                value={inputAmount}
                onChange={(e) => setInputAmount(e.target.value)}
                placeholder="0.0"
                className="flex-1 bg-transparent text-2xl font-semibold text-gray-900 placeholder-gray-400 border-none outline-none"
              />
              <div className="flex items-center space-x-2 bg-white rounded-lg px-3 py-2 shadow-sm">
                <div className={`w-6 h-6 rounded-full ${
                  swapDirection === 'ethToToken' 
                    ? 'bg-gradient-to-br from-gray-400 to-gray-600' 
                    : 'bg-gradient-to-br from-blue-500 to-purple-500'
                }`}></div>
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
              className="w-12 h-12 bg-white border-4 border-gray-100 hover:border-gray-200 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl"
            >
              <ArrowUpDown className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* To Token */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">To</span>
              <span className="text-sm text-gray-500">Balance: {connected ? '15,420' : '--'}</span>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="number"
                value={outputAmount}
                readOnly
                placeholder="0.0"
                className="flex-1 bg-transparent text-2xl font-semibold text-gray-900 placeholder-gray-400 border-none outline-none"
              />
              <div className="flex items-center space-x-2 bg-white rounded-lg px-3 py-2 shadow-sm">
                <div className={`w-6 h-6 rounded-full ${
                  swapDirection === 'ethToToken' 
                    ? 'bg-gradient-to-br from-blue-500 to-purple-500' 
                    : 'bg-gradient-to-br from-gray-400 to-gray-600'
                }`}></div>
                <span className="font-medium">
                  {swapDirection === 'ethToToken' ? 'ARMT' : 'ETH'}
                </span>
              </div>
            </div>
          </div>

          {/* Swap Details */}
          {inputAmount && outputAmount && (
            <div className="bg-blue-50 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Price Impact</span>
                <span className={`font-medium ${parseFloat(priceImpact) > 5 ? 'text-red-600' : 'text-green-600'}`}>
                  {priceImpact}%
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Minimum Received</span>
                <span className="font-medium">
                  {(parseFloat(outputAmount) * (1 - parseFloat(slippage) / 100)).toFixed(6)} {swapDirection === 'ethToToken' ? 'ARMT' : 'ETH'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Network Fee</span>
                <span className="font-medium">~$2.50</span>
              </div>
            </div>
          )}

          {/* Swap Button */}
          <button
            onClick={executeSwap}
            disabled={!connected || !inputAmount || isLoading}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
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

        {/* Advanced Features */}
        <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl">
          <div className="flex items-center space-x-2 mb-3">
            <Info className="w-5 h-5 text-blue-600" />
            <h4 className="font-medium text-gray-900">Advanced Trading Features</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">MEV Protection Enabled</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">Gas Optimization Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-gray-700">Slippage Protection</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-700">Real-time Price Updates</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwapInterface;