import { Meal } from '@/types';
import { Utensils, Clock, Trash2, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface MealsSectionProps {
  meals: Meal[];
  onAddMeal: () => void;
  onDeleteMeal: (id: string) => void;
}

export default function MealsSection({ meals, onAddMeal, onDeleteMeal }: MealsSectionProps) {
  const router = useRouter();
  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
  const totalProtein = meals.reduce((sum, meal) => sum + (meal.protein || 0), 0);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold flex items-center">
          <Utensils className="w-5 h-5 mr-2 text-green-600" />
          Today's Meals
        </h2>
        <div className="flex items-center space-x-2">
          <div className="text-right">
            <div className="text-sm font-bold text-green-600">{totalCalories} cal</div>
            <div className="text-xs text-gray-500">{totalProtein.toFixed(1)}g protein</div>
          </div>
          <button
            onClick={() => router.push('/meals')}
            className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {meals.length === 0 ? (
        <div className="text-center py-8">
          <Utensils className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 mb-4">No meals recorded today</p>
          <button
            onClick={() => router.push('/meals')}
            className="btn-primary"
          >
            Add Your First Meal
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {meals.map((meal) => (
            <div
              key={meal.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1">
                <div className="font-medium text-gray-900">{meal.name}</div>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mt-1">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {formatTime(meal.created_at)}
                  </div>
                  <div className="font-medium text-green-600">{meal.calories} cal</div>
                  {meal.protein && (
                    <div className="text-blue-600">{meal.protein}g protein</div>
                  )}
                </div>
              </div>
              <button
                onClick={() => onDeleteMeal(meal.id)}
                className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          
          <button
            onClick={() => router.push('/meals')}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors flex items-center justify-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Another Meal
          </button>
        </div>
      )}
    </div>
  );
}
