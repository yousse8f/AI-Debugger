import { User } from '@/types';
import { calculateBMR, calculateTDEE } from '@/lib/calculations';
import { Activity, Flame, Target, TrendingUp } from 'lucide-react';

interface StatsSectionProps {
  user: User | null;
  caloriesBurned: number;
}

export default function StatsSection({ user, caloriesBurned }: StatsSectionProps) {
  const bmr = user ? calculateBMR(user) : 0;
  const tdee = user ? calculateTDEE(bmr, user.activity_level) : 0;

  const stats = [
    {
      title: 'BMR',
      value: bmr,
      subtitle: 'Basal Metabolic Rate',
      description: 'Calories burned at rest',
      icon: Flame,
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    },
    {
      title: 'TDEE',
      value: tdee,
      subtitle: 'Total Daily Energy',
      description: 'Calories burned with activity',
      icon: Activity,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Burned Today',
      value: caloriesBurned,
      subtitle: 'Workout Calories',
      description: 'From exercise activities',
      icon: Target,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    }
  ];

  if (bmr === 0) {
    return (
      <div className="card">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-primary-600" />
          Your Stats
        </h2>
        <div className="text-center py-8 text-gray-500">
          <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p>Complete your profile to see your stats</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <TrendingUp className="w-5 h-5 mr-2 text-primary-600" />
        Your Stats
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
            <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className={`text-2xl font-bold ${stat.textColor} mb-1`}>
              {stat.value}
            </div>
            <div className="text-sm font-medium text-gray-900 mb-1">
              {stat.title}
            </div>
            <div className="text-xs text-gray-500">
              {stat.subtitle}
            </div>
            <div className="text-xs text-gray-400 mt-1">
              {stat.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
