import { User } from '@/types';
import { User as UserIcon, Calendar, Weight, Ruler, Heart, Target } from 'lucide-react';

interface UserInfoCardProps {
  user: User | null;
}

export default function UserInfoCard({ user }: UserInfoCardProps) {
  const info = [
    {
      icon: UserIcon,
      label: 'Name',
      value: user?.email?.split('@')[0] || 'Not set',
      color: 'text-blue-600'
    },
    {
      icon: Calendar,
      label: 'Age',
      value: user?.age ? `${user.age} years` : 'Not set',
      color: 'text-green-600'
    },
    {
      icon: Weight,
      label: 'Weight',
      value: user?.weight ? `${user.weight} kg` : 'Not set',
      color: 'text-purple-600'
    },
    {
      icon: Ruler,
      label: 'Height',
      value: user?.height ? `${user.height} cm` : 'Not set',
      color: 'text-orange-600'
    },
    {
      icon: Heart,
      label: 'Gender',
      value: user?.gender || 'Not set',
      color: 'text-pink-600'
    },
    {
      icon: Target,
      label: 'Fitness Goal',
      value: user?.goal ? user.goal.charAt(0).toUpperCase() + user.goal.slice(1) : 'Not set',
      color: 'text-indigo-600'
    }
  ];

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <UserIcon className="w-5 h-5 mr-2 text-primary-600" />
        Personal Information
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {info.map((item, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <item.icon className={`w-5 h-5 ${item.color}`} />
            <div className="flex-1">
              <div className="text-xs text-gray-500 uppercase tracking-wide">{item.label}</div>
              <div className="font-medium text-gray-900">{item.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
