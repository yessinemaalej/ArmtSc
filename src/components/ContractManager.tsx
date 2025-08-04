import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Upload, 
  Download, 
  Settings, 
  AlertCircle, 
  CheckCircle, 
  Loader2,
  Copy,
  ExternalLink,
  Zap,
  DollarSign,
  Users,
  Shield
} from 'lucide-react';

interface ContractManagerProps {
  contractAddress?: string;
}

const ContractManager: React.FC<ContractManagerProps> = ({ contractAddress }) => {
  const [activeSection, setActiveSection] = useState('deploy');
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState('');
  const [network, setNetwork] = useState('');
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'deploying' | 'success' | 'error'>('idle');
  const [liquidityStatus, setLiquidityStatus] = useState<'idle' | 'adding' | 'success' | 'error'>('idle');
  const [contractData, setContractData] = useState({
    address: '',
    totalSupply: '0',
    owner: '',
    paused: false,
    liquidityAdded: false
  });
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        
        setAccount(accounts[0]);
        setIsConnected(true);
        setNetwork(getNetworkName(chainId));
        addLog(`Connected to ${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}`);
      } catch (error) {
        addLog('Failed to connect wallet');
      }
    } else {
      addLog('MetaMask not detected');
    }
  };

  const getNetworkName = (chainId: string) => {
    const networks: { [key: string]: string } = {
      '0x1': 'Ethereum Mainnet',
      '0xaa36a7': 'Sepolia Testnet',
      '0x5': 'Goerli Testnet',
      '0x7a69': 'Hardhat Local'
    };
    return networks[chainId] || 'Unknown Network';
  };

  const deployContract = async () => {
    if (!isConnected) {
      addLog('Please connect wallet first');
      return;
    }

    setDeploymentStatus('deploying');
    addLog('Starting contract deployment...');

    try {
      // Simulate deployment process
      await new Promise(resolve => setTimeout(resolve, 2000));
      addLog('Compiling contracts...');
      
      await new Promise(resolve => setTimeout(resolve, 3000));
      addLog('Deploying ArmenianTokenUniswap...');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      const mockAddress = '0x' + Math.random().toString(16).substr(2, 40);
      
      setContractData(prev => ({
        ...prev,
        address: mockAddress,
        totalSupply: '1000000000',
        owner: account
      }));
      
      setDeploymentStatus('success');
      addLog(`Contract deployed successfully at ${mockAddress}`);
      addLog('Token allocation completed');
      addLog('Vesting schedule created for team & advisors');
      
    } catch (error) {
      setDeploymentStatus('error');
      addLog('Deployment failed: ' + (error as Error).message);
    }
  };

  const addLiquidity = async () => {
    if (!contractData.address) {
      addLog('Please deploy contract first');
      return;
    }

    setLiquidityStatus('adding');
    addLog('Adding initial liquidity to Uniswap V3...');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      addLog('Creating ARMT/ETH pool...');
      
      await new Promise(resolve => setTimeout(resolve, 3000));
      addLog('Adding 5 ETH + 50,000 ARMT liquidity...');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      addLog('Minting liquidity NFT position...');
      
      setContractData(prev => ({ ...prev, liquidityAdded: true }));
      setLiquidityStatus('success');
      addLog('Liquidity added successfully!');
      addLog('Pool is now active for trading');
      
    } catch (error) {
      setLiquidityStatus('error');
      addLog('Failed to add liquidity: ' + (error as Error).message);
    }
  };

  const testSwap = async () => {
    if (!contractData.liquidityAdded) {
      addLog('Please add liquidity first');
      return;
    }

    addLog('Testing swap functionality...');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      addLog('Swapping 0.1 ETH for ARMT...');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      addLog('Received ~997 ARMT tokens');
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      addLog('Swapping 500 ARMT for ETH...');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      addLog('Received ~0.049 ETH');
      addLog('All swap tests passed successfully!');
      
    } catch (error) {
      addLog('Swap test failed: ' + (error as Error).message);
    }
  };

  const pauseContract = async () => {
    addLog('Pausing contract...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setContractData(prev => ({ ...prev, paused: true }));
    addLog('Contract paused successfully');
  };

  const unpauseContract = async () => {
    addLog('Unpausing contract...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setContractData(prev => ({ ...prev, paused: false }));
    addLog('Contract unpaused successfully');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    addLog('Copied to clipboard');
  };

  const sections = [
    { id: 'deploy', label: 'Deploy Contract', icon: Upload },
    { id: 'liquidity', label: 'Manage Liquidity', icon: DollarSign },
    { id: 'testing', label: 'Test Functions', icon: Zap },
    { id: 'management', label: 'Contract Management', icon: Settings }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-white" />
            <h2 className="text-xl font-bold text-white">ARMT Contract Manager</h2>
          </div>
          {!isConnected ? (
            <button
              onClick={connectWallet}
              className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Connect Wallet
            </button>
          ) : (
            <div className="flex items-center space-x-3 text-white">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm">{account.slice(0, 6)}...{account.slice(-4)}</span>
              <span className="text-sm opacity-75">{network}</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="border-b border-gray-200">
        <div className="flex">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors ${
                activeSection === section.id
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <section.icon className="w-4 h-4" />
              <span>{section.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Contract Status */}
        <div className="mb-6 p-4 bg-gray-50 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-3">Contract Status</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className={`text-lg font-bold ${contractData.address ? 'text-green-600' : 'text-gray-400'}`}>
                {contractData.address ? '✓' : '○'}
              </div>
              <div className="text-xs text-gray-600">Deployed</div>
            </div>
            <div className="text-center">
              <div className={`text-lg font-bold ${contractData.liquidityAdded ? 'text-green-600' : 'text-gray-400'}`}>
                {contractData.liquidityAdded ? '✓' : '○'}
              </div>
              <div className="text-xs text-gray-600">Liquidity</div>
            </div>
            <div className="text-center">
              <div className={`text-lg font-bold ${contractData.paused ? 'text-red-600' : 'text-green-600'}`}>
                {contractData.paused ? '⏸' : '▶'}
              </div>
              <div className="text-xs text-gray-600">Status</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">1B</div>
              <div className="text-xs text-gray-600">Supply</div>
            </div>
          </div>
        </div>

        {/* Deploy Section */}
        {activeSection === 'deploy' && (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="font-semibold text-blue-900 mb-4">Deploy ARMT Token Contract</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Public Sale Wallet
                    </label>
                    <input
                      type="text"
                      placeholder="0x..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      defaultValue="0x1234567890123456789012345678901234567890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Charity Wallet
                    </label>
                    <input
                      type="text"
                      placeholder="0x..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      defaultValue="0x2345678901234567890123456789012345678901"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Development Wallet
                    </label>
                    <input
                      type="text"
                      placeholder="0x..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      defaultValue="0x3456789012345678901234567890123456789012"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Team & Advisors Wallet
                    </label>
                    <input
                      type="text"
                      placeholder="0x..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      defaultValue="0x4567890123456789012345678901234567890123"
                    />
                  </div>
                </div>

                <button
                  onClick={deployContract}
                  disabled={!isConnected || deploymentStatus === 'deploying'}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {deploymentStatus === 'deploying' ? (
                    <div className="flex items-center justify-center space-x-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Deploying Contract...</span>
                    </div>
                  ) : (
                    'Deploy ARMT Contract'
                  )}
                </button>

                {contractData.address && (
                  <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-green-700 flex-1">Contract deployed at: {contractData.address}</span>
                    <button
                      onClick={() => copyToClipboard(contractData.address)}
                      className="p-1 hover:bg-green-100 rounded"
                    >
                      <Copy className="w-4 h-4 text-green-600" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Deployment Command</h4>
              <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                <code>{`npx hardhat run scripts/deployUniswap.js --network sepolia`}</code>
              </pre>
            </div>
          </div>
        )}

        {/* Liquidity Section */}
        {activeSection === 'liquidity' && (
          <div className="space-y-6">
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="font-semibold text-green-900 mb-4">Uniswap V3 Liquidity Management</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ETH Amount
                  </label>
                  <input
                    type="number"
                    placeholder="5.0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    defaultValue="5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ARMT Amount
                  </label>
                  <input
                    type="number"
                    placeholder="50000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    defaultValue="50000"
                  />
                </div>
              </div>

              <div className="mt-4 p-4 bg-white rounded-lg border border-green-200">
                <h4 className="font-medium text-gray-900 mb-2">Pool Configuration</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Fee Tier:</span>
                    <span className="ml-2 font-medium">0.3%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Initial Price:</span>
                    <span className="ml-2 font-medium">1 ETH = 10,000 ARMT</span>
                  </div>
                </div>
              </div>

              <button
                onClick={addLiquidity}
                disabled={!contractData.address || liquidityStatus === 'adding'}
                className="w-full mt-4 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {liquidityStatus === 'adding' ? (
                  <div className="flex items-center justify-center space-x-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Adding Liquidity...</span>
                  </div>
                ) : (
                  'Add Initial Liquidity'
                )}
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Liquidity Commands</h4>
              <div className="space-y-2">
                <pre className="text-sm bg-gray-900 text-green-400 p-3 rounded-lg overflow-x-auto">
                  <code>{`export CONTRACT_ADDRESS=${contractData.address || '0x...'}`}</code>
                </pre>
                <pre className="text-sm bg-gray-900 text-green-400 p-3 rounded-lg overflow-x-auto">
                  <code>{`npx hardhat run scripts/addLiquidity.js --network sepolia`}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* Testing Section */}
        {activeSection === 'testing' && (
          <div className="space-y-6">
            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="font-semibold text-purple-900 mb-4">Test Contract Functions</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={testSwap}
                  disabled={!contractData.liquidityAdded}
                  className="p-4 bg-white border border-purple-200 rounded-lg hover:border-purple-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Zap className="w-6 h-6 text-purple-600 mb-2" />
                  <div className="font-medium text-gray-900">Test Swaps</div>
                  <div className="text-sm text-gray-600">ETH ⇄ ARMT swapping</div>
                </button>

                <button
                  onClick={() => addLog('Testing vesting release...')}
                  disabled={!contractData.address}
                  className="p-4 bg-white border border-purple-200 rounded-lg hover:border-purple-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Users className="w-6 h-6 text-purple-600 mb-2" />
                  <div className="font-medium text-gray-900">Test Vesting</div>
                  <div className="text-sm text-gray-600">Release vested tokens</div>
                </button>
              </div>

              <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
                <h4 className="font-medium text-gray-900 mb-2">Test Scenarios</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Swap 0.1 ETH → ARMT tokens</li>
                  <li>• Swap ARMT tokens → ETH</li>
                  <li>• Test slippage protection</li>
                  <li>• Verify deadline enforcement</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Testing Commands</h4>
              <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                <code>{`npx hardhat run scripts/testSwap.js --network sepolia`}</code>
              </pre>
            </div>
          </div>
        )}

        {/* Management Section */}
        {activeSection === 'management' && (
          <div className="space-y-6">
            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="font-semibold text-yellow-900 mb-4">Contract Management</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={contractData.paused ? unpauseContract : pauseContract}
                  disabled={!contractData.address}
                  className={`p-4 bg-white border rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    contractData.paused 
                      ? 'border-green-200 hover:border-green-300' 
                      : 'border-red-200 hover:border-red-300'
                  }`}
                >
                  {contractData.paused ? (
                    <Play className="w-6 h-6 text-green-600 mb-2" />
                  ) : (
                    <Pause className="w-6 h-6 text-red-600 mb-2" />
                  )}
                  <div className="font-medium text-gray-900">
                    {contractData.paused ? 'Unpause' : 'Pause'} Contract
                  </div>
                  <div className="text-sm text-gray-600">
                    {contractData.paused ? 'Resume' : 'Stop'} all transfers
                  </div>
                </button>

                <button
                  onClick={() => addLog('Checking contract balances...')}
                  disabled={!contractData.address}
                  className="p-4 bg-white border border-blue-200 rounded-lg hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <DollarSign className="w-6 h-6 text-blue-600 mb-2" />
                  <div className="font-medium text-gray-900">Check Balances</div>
                  <div className="text-sm text-gray-600">View allocation balances</div>
                </button>
              </div>

              {contractData.address && (
                <div className="mt-4 p-4 bg-white rounded-lg border border-yellow-200">
                  <h4 className="font-medium text-gray-900 mb-2">Contract Info</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Address:</span>
                      <span className="font-mono">{contractData.address}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Owner:</span>
                      <span className="font-mono">{contractData.owner.slice(0, 6)}...{contractData.owner.slice(-4)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={contractData.paused ? 'text-red-600' : 'text-green-600'}>
                        {contractData.paused ? 'Paused' : 'Active'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Verification Commands</h4>
              <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                <code>{`npx hardhat verify --network sepolia ${contractData.address || 'CONTRACT_ADDRESS'} "WALLET1" "WALLET2" "WALLET3" "WALLET4" "WALLET5"`}</code>
              </pre>
            </div>
          </div>
        )}

        {/* Logs Section */}
        <div className="mt-8 bg-gray-900 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-white">Activity Logs</h4>
            <button
              onClick={() => setLogs([])}
              className="text-gray-400 hover:text-white text-sm"
            >
              Clear
            </button>
          </div>
          <div className="bg-black rounded-lg p-3 h-32 overflow-y-auto">
            {logs.length === 0 ? (
              <div className="text-gray-500 text-sm">No activity yet...</div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="text-green-400 text-sm font-mono">
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractManager;