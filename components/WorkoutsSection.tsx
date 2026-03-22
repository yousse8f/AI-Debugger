import { Workout } from '@/types';
import { Dumbbell, Clock, Flame, Trash2, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface WorkoutsSectionProps {
  workouts: Workout[];
  onAddWorkout: () => void;
  onDeleteWorkout: (id: string) => void;
}

export default function WorkoutsSection({ workouts, onAddWorkout, onDeleteWorkout }: WorkoutsSectionProps) {
  const router = useRouter();
  const totalCaloriesBurned = workouts.reduce((sum, workout) => sum + workout.calories_burned, 0);
  const totalDuration = workouts.reduce((sum, workout) => sum + workout.duration, 0);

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
          <Dumbbell className="w-5 h-5 mr-2 text-orange-600" />
          Today's Workouts
        </h2>
        <div className="flex items-center space-x-2">
          <div className="text-right">
            <div className="text-sm font-bold text-orange-600">{totalCaloriesBurned} cal</div>
            <div className="text-xs text-gray-500">{totalDuration} min</div>
          </div>
          <button
            onClick={() => router.push('/workouts')}
            className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {workouts.length === 0 ? (
        <div className="text-center py-8">
          <Dumbbell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 mb-4">No workouts recorded today</p>
          <button
            onClick={() => router.push('/workouts')}
            className="btn-primary"
          >
            Add Your First Workout
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {workouts.map((workout) => (
            <div
              key={workout.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1">
                <div className="font-medium text-gray-900">{workout.type}</div>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mt-1">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {formatTime(workout.created_at)}
                  </div>
                  <div className="flex items-center">
                    <Dumbbell className="w-3 h-3 mr-1" />
                    {workout.duration} min
                  </div>
                  <div className="flex items-center text-orange-600">
                    <Flame className="w-3 h-3 mr-1" />
                    {workout.calories_burned} cal
                  </div>
                </div>
              </div>
              <button
                onClick={() => onDeleteWorkout(workout.id)}
                className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          
          <button
            onClick={() => router.push('/workouts')}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors flex items-center justify-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Another Workout
          </button>
        </div>
      )}
    </div>
  );
}
