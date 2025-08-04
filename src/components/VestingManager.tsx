import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Users, 
  Unlock, 
  Lock, 
  TrendingUp, 
  Calendar,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Download
} from 'lucide-react';

interface VestingSchedule {
  beneficiary: string;
  totalAmount: string;
  releasedAmount: string;
  vestedAmount: string;
  releasableAmount: string;
  startTime: Date;
  cliffEnd: Date;
  vestingEnd: Date;
  isActive: boolean;
}

const VestingManager: React.FC = () => {
  const [vestingSchedules, setVestingSchedules] = useState<VestingSchedule[]>([]);
  const [selectedSchedule, setSelectedSchedule] = useState<VestingSchedule | null>(null);
  const [isReleasing, setIsReleasing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mock vesting data
  useEffect(() => {
    const mockSchedules: VestingSchedule[] = [
      {
        beneficiary: '0x4567890123456789012345678901234567890123',
        totalAmount: '100,000,000',
        releasedAmount: '25,000,000',
        vestedAmount: '41,666,667',
        releasableAmount: '16,666,667',
        startTime: new Date('2024-01-01'),
        cliffEnd: new Date('2024-07-01'),
        vestingEnd: new Date('2026-01-01'),
        isActive: true
      },
      {
        beneficiary: '0x7890123456789012345678901234567890123456',
        totalAmount: '50,000,000',
        releasedAmount: '0',
        vestedAmount: '0',
        releasableAmount: '0',
        startTime: new Date('2024-06-01'),
        cliffEnd: new Date('2024-12-01'),
        vestingEnd: new Date('2026-06-01'),
        isActive: false
      }
    ];
    setVestingSchedules(mockSchedules);
    setSelectedSchedule(mockSchedules[0]);
  }, []);

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const calculateVestingProgress = (schedule: VestingSchedule) => {
    const now = currentTime.getTime();
    const start = schedule.startTime.getTime();
    const end = schedule.vestingEnd.getTime();
    const cliff = schedule.cliffEnd.getTime();

    if (now < cliff) return 0;
    if (now >= end) return 100;

    return ((now - start) / (end - start)) * 100;
  };

  const getVestingStatus = (schedule: VestingSchedule) => {
    const now = currentTime.getTime();
    const cliff = schedule.cliffEnd.getTime();
    const end = schedule.vestingEnd.getTime();

    if (now < cliff) return { status: 'cliff', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    if (now >= end) return { status: 'completed', color: 'text-green-600', bg: 'bg-green-50' };
    return { status: 'vesting', color: 'text-blue-600', bg: 'bg-blue-50' };
  };

  const releaseVestedTokens = async (beneficiary: string) => {
    setIsReleasing(true);
    try {
      // Simulate release transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update the schedule
      setVestingSchedules(prev => 
        prev.map(schedule => 
          schedule.beneficiary === beneficiary
            ? {
                ...schedule,
                releasedAmount: (parseFloat(schedule.releasedAmount.replace(/,/g, '')) + 
                                parseFloat(schedule.releasableAmount.replace(/,/g, ''))).toLocaleString(),
                releasableAmount: '0'
              }
            : schedule
        )
      );
    } catch (error) {
      console.error('Release failed:', error);
    } finally {
      setIsReleasing(false);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTimeRemaining = (targetDate: Date) => {
    const now = currentTime.getTime();
    const target = targetDate.getTime();
    const diff = target - now;

    if (diff <= 0) return 'Completed';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const months = Math.floor(days / 30);

    if (months > 0) return `${months} months remaining`;
    return `${days} days remaining`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
        <div className="flex items-center space-x-3">
          <Clock className="w-6 h-6 text-white" />
          <h3 className="text-xl font-bold text-white">Token Vesting Management</h3>
        </div>
      </div>

      <div className="p-6">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600">Total Beneficiaries</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{vestingSchedules.length}</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-600">Total Vesting</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {vestingSchedules.reduce((sum, s) => sum + parseFloat(s.totalAmount.replace(/,/g, '')), 0).toLocaleString()} ARMT
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Unlock className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-gray-600">Released</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {vestingSchedules.reduce((sum, s) => sum + parseFloat(s.releasedAmount.replace(/,/g, '')), 0).toLocaleString()} ARMT
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-yellow-600" />
              <span className="text-sm text-gray-600">Releasable</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {vestingSchedules.reduce((sum, s) => sum + parseFloat(s.releasableAmount.replace(/,/g, '')), 0).toLocaleString()} ARMT
            </div>
          </div>
        </div>

        {/* Vesting Schedules List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Schedule List */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Vesting Schedules</h4>
            {vestingSchedules.map((schedule, index) => {
              const progress = calculateVestingProgress(schedule);
              const status = getVestingStatus(schedule);
              
              return (
                <div
                  key={index}
                  onClick={() => setSelectedSchedule(schedule)}
                  className={`p-4 border rounded-xl cursor-pointer transition-all hover:border-blue-300 ${
                    selectedSchedule?.beneficiary === schedule.beneficiary
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {schedule.beneficiary.slice(0, 6)}...{schedule.beneficiary.slice(-4)}
                        </div>
                        <div className="text-sm text-gray-500">Team & Advisors</div>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${status.color} ${status.bg}`}>
                      {status.status.charAt(0).toUpperCase() + status.status.slice(1)}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{progress.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Releasable</span>
                      <span className="font-medium text-green-600">{schedule.releasableAmount} ARMT</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Schedule Details */}
          {selectedSchedule && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Schedule Details</h4>
                
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Beneficiary</span>
                    <span className="font-mono text-sm">{selectedSchedule.beneficiary}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Amount</span>
                    <span className="font-medium">{selectedSchedule.totalAmount} ARMT</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Released</span>
                    <span className="font-medium text-blue-600">{selectedSchedule.releasedAmount} ARMT</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vested</span>
                    <span className="font-medium text-green-600">{selectedSchedule.vestedAmount} ARMT</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Releasable</span>
                    <span className="font-medium text-purple-600">{selectedSchedule.releasableAmount} ARMT</span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Vesting Timeline</h4>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">Vesting Start</div>
                      <div className="text-sm text-gray-600">{formatDate(selectedSchedule.startTime)}</div>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      currentTime >= selectedSchedule.cliffEnd ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">Cliff End</div>
                      <div className="text-sm text-gray-600">
                        {formatDate(selectedSchedule.cliffEnd)}
                        {currentTime < selectedSchedule.cliffEnd && (
                          <span className="ml-2 text-yellow-600">
                            ({formatTimeRemaining(selectedSchedule.cliffEnd)})
                          </span>
                        )}
                      </div>
                    </div>
                    {currentTime >= selectedSchedule.cliffEnd ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Clock className="w-5 h-5 text-yellow-500" />
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      currentTime >= selectedSchedule.vestingEnd ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">Vesting End</div>
                      <div className="text-sm text-gray-600">
                        {formatDate(selectedSchedule.vestingEnd)}
                        {currentTime < selectedSchedule.vestingEnd && (
                          <span className="ml-2 text-blue-600">
                            ({formatTimeRemaining(selectedSchedule.vestingEnd)})
                          </span>
                        )}
                      </div>
                    </div>
                    {currentTime >= selectedSchedule.vestingEnd ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Calendar className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>

              {/* Release Action */}
              {parseFloat(selectedSchedule.releasableAmount.replace(/,/g, '')) > 0 && (
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Unlock className="w-5 h-5 text-purple-600" />
                    <h4 className="font-semibold text-gray-900">Release Vested Tokens</h4>
                  </div>
                  
                  <div className="mb-4 p-3 bg-white rounded-lg border border-purple-200">
                    <div className="text-sm text-gray-600 mb-1">Ready to release</div>
                    <div className="text-xl font-bold text-purple-600">
                      {selectedSchedule.releasableAmount} ARMT
                    </div>
                  </div>
                  
                  <button
                    onClick={() => releaseVestedTokens(selectedSchedule.beneficiary)}
                    disabled={isReleasing}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {isReleasing ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Releasing...</span>
                      </div>
                    ) : (
                      'Release Vested Tokens'
                    )}
                  </button>
                </div>
              )}

              {/* Export Data */}
              <button className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
                <Download className="w-5 h-5" />
                <span>Export Vesting Data</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VestingManager;