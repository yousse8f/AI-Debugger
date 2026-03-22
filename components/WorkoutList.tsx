import { Workout } from '@/types';
import { getWorkoutIntensity } from '@/lib/calories-calculator';
import { Dumbbell, Clock, Flame, Trash2, Edit2, TrendingUp, Info } from 'lucide-react';

interface WorkoutListProps {
  workouts: Workout[];
  onDeleteWorkout: (id: string) => void;
  onEditWorkout?: (workout: Workout) => void;
}

export default function WorkoutList({ workouts, onDeleteWorkout, onEditWorkout }: WorkoutListProps) {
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

  const getExerciseIcon = (exerciseType: string) => {
    const exercise = exerciseType.toLowerCase();
    if (exercise.includes('run') || exercise.includes('jog')) return '🏃';
    if (exercise.includes('walk')) return '🚶';
    if (exercise.includes('cycle') || exercise.includes('bike')) return '🚴';
    if (exercise.includes('swim')) return '🏊';
    if (exercise.includes('push') || exercise.includes('bench') || exercise.includes('press')) return '🏋️';
    if (exercise.includes('squat') || exercise.includes('deadlift')) return '💪';
    if (exercise.includes('pull') || exercise.includes('chin')) return '🎯';
    if (exercise.includes('yoga') || exercise.includes('stretch')) return '🧘';
    if (exercise.includes('plank')) return '🧘';
    return '💪';
  };

  const getCategoryColor = (category?: string) => {
    switch (category) {
      case 'chest': return 'text-red-600 bg-red-50';
      case 'back': return 'text-blue-600 bg-blue-50';
      case 'arms': return 'text-purple-600 bg-purple-50';
      case 'legs': return 'text-green-600 bg-green-50';
      case 'shoulders': return 'text-orange-600 bg-orange-50';
      case 'cardio': return 'text-pink-600 bg-pink-50';
      case 'core': return 'text-indigo-600 bg-indigo-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  if (workouts.length === 0) {
    return (
      <div className="card">
        <div className="text-center py-12">
          <Dumbbell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No workouts today</h3>
          <p className="text-gray-500 mb-6">
            Start tracking your workouts to see your progress here
          </p>
          <div className="space-y-3">
            <div className="text-sm text-gray-600">
              💡 Try adding a workout like:
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {['Running', 'Push-ups', 'Squats', 'Bench Press', 'Cycling'].map((exercise) => (
                <span key={exercise} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  {getExerciseIcon(exercise)} {exercise}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      {/* Header with Summary */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold flex items-center">
          <Dumbbell className="w-5 h-5 mr-2 text-orange-600" />
          Today's Workouts
        </h2>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-sm font-bold text-orange-600">{totalCaloriesBurned}</div>
            <div className="text-xs text-gray-500">calories burned</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-blue-600">{totalDuration}</div>
            <div className="text-xs text-gray-500">minutes</div>
          </div>
        </div>
      </div>

      {/* Workout List */}
      <div className="space-y-3">
        {workouts.map((workout) => {
          const intensity = getWorkoutIntensity(workout.calories_burned, workout.duration);
          const categoryColors = getCategoryColor(workout.category);
          
          return (
            <div
              key={workout.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-4 flex-1">
                {/* Exercise Icon */}
                <div className="text-2xl">
                  {getExerciseIcon(workout.type)}
                </div>
                
                {/* Workout Details */}
                <div className="flex-1">
                  <div className="font-medium text-gray-900 mb-1">
                    {workout.type}
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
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
                    {workout.category && (
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors}`}>
                        {workout.category}
                      </div>
                    )}
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      intensity.level === 'very-high' ? 'bg-red-100 text-red-700' :
                      intensity.level === 'high' ? 'bg-orange-100 text-orange-700' :
                      intensity.level === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {intensity.level}
                    </div>
                  </div>
                  
                  {/* Sets and Reps if available */}
                  {(workout.sets || workout.reps) && (
                    <div className="text-xs text-gray-500 mt-1">
                      {workout.sets && `${workout.sets} sets`}
                      {workout.sets && workout.reps && ' × '}
                      {workout.reps && `${workout.reps} reps`}
                    </div>
                  )}

                  {/* MET and Custom Calories Info */}
                  <div className="flex items-center space-x-3 text-xs text-gray-500 mt-1">
                    {workout.met && (
                      <div className="flex items-center">
                        <Info className="w-3 h-3 mr-1" />
                        MET {workout.met}
                      </div>
                    )}
                    {workout.custom_calories && (
                      <div className="text-blue-600">
                        Manual calories
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                {onEditWorkout && (
                  <button
                    onClick={() => onEditWorkout(workout)}
                    className="text-blue-500 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => onDeleteWorkout(workout.id)}
                  className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Today's Performance</span>
          </div>
          <div className="flex items-center space-x-4 text-sm text-blue-800">
            <div>
              <span className="font-bold">{totalCaloriesBurned}</span> calories
            </div>
            <div>
              <span className="font-bold">{totalDuration}</span> minutes
            </div>
            <div>
              <span className="font-bold">
                {Math.round(totalCaloriesBurned / totalDuration * 10) / 10}
              </span> cal/min
            </div>
          </div>
        </div>
        
        {/* Workout Breakdown by Category */}
        {workouts.length > 1 && (
          <div className="mt-3 pt-3 border-t border-blue-200">
            <div className="text-xs text-blue-700 font-medium mb-2">Workout Breakdown:</div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(
                workouts.reduce((acc, workout) => {
                  const category = workout.category || 'other';
                  acc[category] = (acc[category] || 0) + 1;
                  return acc;
                }, {} as Record<string, number>)
              ).map(([category, count]) => (
                <div key={category} className="flex items-center space-x-1">
                  <span className="capitalize text-xs">{category}</span>
                  <span className="text-xs font-bold">({count})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
