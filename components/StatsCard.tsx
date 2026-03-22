import { User } from '@/types';
import { calculateBMR, calculateTDEE, calculateDailyCalorieTarget } from '@/lib/calculations';
import { Flame, Activity, Target, Info } from 'lucide-react';

interface StatsCardProps {
  user: User | null;
}

export default function StatsCard({ user }: StatsCardProps) {
  const bmr = user ? calculateBMR(user) : 0;
  const tdee = user ? calculateTDEE(bmr, user.activity_level) : 0;
  const dailyTarget = user ? calculateDailyCalorieTarget(tdee, user.goal) : 0;

  const stats = [
    {
      icon: Flame,
      label: 'BMR',
      value: bmr,
      description: 'Calories burned at rest',
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    },
    {
      icon: Activity,
      label: 'TDEE',
      value: tdee,
      description: 'Total daily energy expenditure',
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      icon: Target,
      label: 'Daily Target',
      value: dailyTarget,
      description: 'Calories to consume daily',
      color: 'bg-green-500',
      textColor: 'text-green-600'
    }
  ];

  if (!user || bmr === 0) {
    return (
      <div className="card">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-primary-600" />
          Your Metabolic Stats
        </h2>
        <div className="text-center py-8 text-gray-500">
          <Info className="w-12 h-12 mx-auto mb-3 text-gray-400" />
          <p>Complete your profile to see your calculated stats</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <Activity className="w-5 h-5 mr-2 text-primary-600" />
        Your Metabolic Stats
      </h2>
      
      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 ${stat.color} rounded-full flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">{stat.label}</div>
                <div className="text-xs text-gray-500">{stat.description}</div>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</div>
              <div className="text-xs text-gray-500">cal/day</div>
            </div>
          </div>
        ))}
        
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start space-x-2">
            <Info className="w-4 h-4 text-blue-600 mt-0.5" />
            <div className="text-sm text-blue-800">
              <strong>Goal Adjustment:</strong> Your daily target is {dailyTarget > tdee ? '+' : ''}{dailyTarget - tdee} calories from your TDEE based on your "{user?.goal}" goal.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
