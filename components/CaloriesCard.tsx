import { Progress } from '@/components/ui/progress';
import { Flame, Target, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface CaloriesCardProps {
  consumed: number;
  burned: number;
  remaining: number;
  dailyTarget: number;
}

export default function CaloriesCard({ consumed, burned, remaining, dailyTarget }: CaloriesCardProps) {
  const netCalories = consumed - burned;
  const progressPercentage = Math.min((netCalories / dailyTarget) * 100, 100);
  const isOverTarget = netCalories > dailyTarget;

  const getStatusColor = () => {
    if (isOverTarget) return 'text-red-600';
    if (remaining < 200) return 'text-orange-600';
    return 'text-green-600';
  };

  const getStatusIcon = () => {
    if (isOverTarget) return <TrendingUp className="w-5 h-5" />;
    if (remaining < 200) return <Minus className="w-5 h-5" />;
    return <TrendingDown className="w-5 h-5" />;
  };

  const getStatusText = () => {
    if (isOverTarget) return 'Over target';
    if (remaining < 200) return 'Near target';
    return 'On track';
  };

  return (
    <div className="card bg-gradient-to-br from-white to-gray-50 border-2 border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <Flame className="w-6 h-6 mr-2 text-orange-500" />
          Today's Calories
        </h2>
        <div className={`flex items-center space-x-1 px-3 py-1 rounded-full bg-gray-100 ${getStatusColor()}`}>
          {getStatusIcon()}
          <span className="text-sm font-medium">{getStatusText()}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{consumed}</div>
          <div className="text-xs text-gray-600 uppercase tracking-wide">Consumed</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600">{burned}</div>
          <div className="text-xs text-gray-600 uppercase tracking-wide">Burned</div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${getStatusColor()}`}>
            {Math.max(0, remaining)}
          </div>
          <div className="text-xs text-gray-600 uppercase tracking-wide">Remaining</div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Daily Progress</span>
          <span className="font-medium">{Math.round(progressPercentage)}%</span>
        </div>
        
        <div className="relative">
          <Progress 
            value={progressPercentage} 
            className={`h-4 ${isOverTarget ? 'bg-red-200' : 'bg-gray-200'}`}
          />
          <div 
            className={`absolute top-0 left-0 h-4 rounded-full transition-all duration-500 ${
              isOverTarget ? 'bg-red-500' : 'bg-gradient-to-r from-green-500 to-green-600'
            }`}
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          />
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Daily Target</span>
          <span className="font-bold text-gray-900">{dailyTarget} cal</span>
        </div>
      </div>

      {isOverTarget && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center space-x-2 text-red-800 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>You're {Math.round(netCalories - dailyTarget)} calories over your target</span>
          </div>
        </div>
      )}
    </div>
  );
}
