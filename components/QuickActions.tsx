import { useRouter } from 'next/navigation';
import { Utensils, Dumbbell, Plus } from 'lucide-react';

export default function QuickActions() {
  const router = useRouter();

  const actions = [
    {
      id: 'meal',
      label: 'Add Meal',
      icon: Utensils,
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
      route: '/meals'
    },
    {
      id: 'workout',
      label: 'Add Workout',
      icon: Dumbbell,
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600',
      route: '/workouts'
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => router.push(action.route)}
          className={`${action.color} ${action.hoverColor} text-white p-4 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110 flex items-center space-x-2`}
        >
          <action.icon className="w-5 h-5" />
          <Plus className="w-4 h-4" />
          <span className="font-medium whitespace-nowrap">{action.label}</span>
        </button>
      ))}
    </div>
  );
}
