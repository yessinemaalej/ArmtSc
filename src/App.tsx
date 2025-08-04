import React, { useState } from 'react';
import { Shield, Coins, Users, Heart, Code, Lock, Zap, Settings, Clock, TrendingUp } from 'lucide-react';
import ContractManager from './components/ContractManager';
import SwapInterface from './components/SwapInterface';
import VestingManager from './components/VestingManager';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const tokenSpecs = {
    name: 'Armenian Token',
    symbol: 'ARMT',
    decimals: 18,
    totalSupply: '1,000,000,000',
    standard: 'ERC-20 (OpenZeppelin)'
  };

  const allocation = [
    { category: 'Public Sale', percentage: 40, amount: '400,000,000', color: 'bg-blue-500', icon: Coins },
    { category: 'Charity Reserve', percentage: 25, amount: '250,000,000', color: 'bg-red-500', icon: Heart },
    { category: 'Development', percentage: 15, amount: '150,000,000', color: 'bg-green-500', icon: Code },
    { category: 'Team & Advisors', percentage: 10, amount: '100,000,000', color: 'bg-purple-500', icon: Users },
    { category: 'Liquidity Pool', percentage: 10, amount: '100,000,000', color: 'bg-yellow-500', icon: Lock }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Armenian Token</h1>
                <p className="text-sm text-gray-500">Complete DeFi Management Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Production Ready
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                Uniswap V3 Integrated
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                Solidity ^0.8.20
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: Shield },
              { id: 'deploy', label: 'Deploy & Manage', icon: Settings },
              { id: 'trading', label: 'DEX Trading', icon: TrendingUp },
              { id: 'vesting', label: 'Vesting', icon: Clock },
              { id: 'allocation', label: 'Token Allocation', icon: Coins }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Token Overview */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Token Overview</h2>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">OpenZeppelin Secure</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(tokenSpecs).map(([key, value]) => (
                  <div key={key} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                    <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="text-xl font-semibold text-gray-900">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Platform Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { icon: Shield, title: 'Smart Contract Deployment', desc: 'Deploy and manage ARMT token contracts with full Uniswap integration' },
                  { icon: TrendingUp, title: 'DEX Trading Interface', desc: 'Advanced trading interface with real-time price feeds and slippage protection' },
                  { icon: Clock, title: 'Vesting Management', desc: 'Complete vesting schedule management with automated token releases' },
                  { icon: Zap, title: 'Liquidity Management', desc: 'Add and manage Uniswap V3 liquidity positions with NFT tracking' },
                  { icon: Settings, title: 'Contract Controls', desc: 'Pause/unpause functionality and emergency recovery mechanisms' },
                  { icon: Coins, title: 'Token Analytics', desc: 'Real-time tracking of token allocation and distribution metrics' }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button
                onClick={() => setActiveTab('deploy')}
                className="p-6 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-2xl hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105"
              >
                <Settings className="w-8 h-8 mb-3" />
                <h3 className="font-semibold mb-2">Deploy Contract</h3>
                <p className="text-sm opacity-90">Deploy ARMT token with Uniswap integration</p>
              </button>
              
              <button
                onClick={() => setActiveTab('trading')}
                className="p-6 bg-gradient-to-br from-green-500 to-blue-600 text-white rounded-2xl hover:from-green-600 hover:to-blue-700 transition-all transform hover:scale-105"
              >
                <TrendingUp className="w-8 h-8 mb-3" />
                <h3 className="font-semibold mb-2">Start Trading</h3>
                <p className="text-sm opacity-90">Trade ARMT tokens on Uniswap V3</p>
              </button>
              
              <button
                onClick={() => setActiveTab('vesting')}
                className="p-6 bg-gradient-to-br from-purple-500 to-pink-600 text-white rounded-2xl hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105"
              >
                <Clock className="w-8 h-8 mb-3" />
                <h3 className="font-semibold mb-2">Manage Vesting</h3>
                <p className="text-sm opacity-90">Track and release vested tokens</p>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'deploy' && <ContractManager />}
        {activeTab === 'trading' && <SwapInterface />}
        {activeTab === 'vesting' && <VestingManager />}

        {activeTab === 'allocation' && (
          <div className="space-y-8">
            {/* Token Allocation Chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Token Allocation</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Visual Chart */}
                <div className="relative">
                  <div className="w-64 h-64 mx-auto">
                    <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                      {allocation.map((item, index) => {
                        const offset = allocation.slice(0, index).reduce((sum, prev) => sum + prev.percentage, 0);
                        const circumference = 2 * Math.PI * 40;
                        const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
                        const strokeDashoffset = -((offset / 100) * circumference);
                        
                        return (
                          <circle
                            key={index}
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke={item.color.replace('bg-', '#').replace('-500', '')}
                            strokeWidth="12"
                            strokeDasharray={strokeDasharray}
                            strokeDashoffset={strokeDashoffset}
                            className="transition-all duration-300 hover:stroke-width-14"
                          />
                        );
                      })}
                    </svg>
                  </div>
                </div>

                {/* Allocation Details */}
                <div className="space-y-4">
                  {allocation.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{item.category}</h3>
                          <p className="text-sm text-gray-500">{item.amount} ARMT</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">{item.percentage}%</div>
                        <div className={`w-4 h-4 rounded ${item.color} ml-auto`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Vesting Information */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Vesting Schedule</h2>
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Lock className="w-6 h-6 text-purple-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Team & Advisors Vesting</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">100M</div>
                    <div className="text-sm text-gray-600">Total Tokens</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">6 Months</div>
                    <div className="text-sm text-gray-600">Cliff Period</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">24 Months</div>
                    <div className="text-sm text-gray-600">Vesting Duration</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;