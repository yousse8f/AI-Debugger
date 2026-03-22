import { useState, useEffect } from 'react';
import { Exercise } from '@/lib/exercises-data';
import { 
  calculateCaloriesFromSetsReps, 
  calculateCustomExerciseCaloriesFromSetsReps,
  getDefaultMETValue,
  getWorkoutIntensity,
  getEstimatedDuration
} from '@/lib/calories-calculator';
import { User } from '@/types';
import { Clock, Zap, Calculator, Check, Info } from 'lucide-react';
import ExerciseSelector from '@/components/ExerciseSelector';

interface WorkoutFormProps {
  user: User | null;
  selectedExercise: Exercise | null;
  customExerciseName: string;
  onExerciseSelect: (exercise: Exercise) => void;
  onCustomExercise: (name: string) => void;
  onSubmit: (workoutData: WorkoutData) => void;
  loading: boolean;
}

export interface WorkoutData {
  type: string;
  category: string;
  duration: number;
  calories_burned: number;
  sets: number;
  reps?: number;
  met?: number;
  custom_calories?: boolean;
}

export default function WorkoutForm({
  user,
  selectedExercise,
  customExerciseName,
  onExerciseSelect,
  onCustomExercise,
  onSubmit,
  loading
}: WorkoutFormProps) {
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [manualCalories, setManualCalories] = useState('');
  const [useManualCalories, setUseManualCalories] = useState(false);
  const [estimatedCalories, setEstimatedCalories] = useState(0);
  const [customMET, setCustomMET] = useState('');

  // Calculate estimated calories when sets/reps or exercise changes
  useEffect(() => {
    if (sets && user?.weight) {
      const setsNum = parseInt(sets);
      
      if (!isNaN(setsNum) && setsNum > 0) {
        const repsNum = reps ? parseInt(reps) : undefined;
        
        if (selectedExercise) {
          const calories = calculateCaloriesFromSetsReps(selectedExercise, setsNum, repsNum, user.weight);
          setEstimatedCalories(calories);
        } else if (customExerciseName) {
          const metValue = customMET ? parseFloat(customMET) : getDefaultMETValue('custom');
          const calories = calculateCustomExerciseCaloriesFromSetsReps(metValue, setsNum, repsNum, user.weight);
          setEstimatedCalories(calories);
        } else {
          setEstimatedCalories(0);
        }
      } else {
        setEstimatedCalories(0);
      }
    } else {
      setEstimatedCalories(0);
    }
  }, [selectedExercise, customExerciseName, sets, reps, customMET, user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedExercise && !customExerciseName) return;
    if (!sets || parseInt(sets) <= 0) return;

    const workoutName = selectedExercise ? selectedExercise.name : customExerciseName;
    const workoutCategory = selectedExercise ? selectedExercise.muscle : 'custom';
    const setsNum = parseInt(sets);
    const repsNum = reps ? parseInt(reps) : undefined;
    
    // Calculate estimated duration based on sets and reps
    const estimatedDuration = Math.round(getEstimatedDuration(setsNum, repsNum));
    
    let calories = 0;
    let metValue: number | undefined;
    
    if (useManualCalories && manualCalories) {
      calories = parseInt(manualCalories);
    } else {
      calories = estimatedCalories;
      metValue = selectedExercise ? selectedExercise.met : 
                (customMET ? parseFloat(customMET) : getDefaultMETValue('custom'));
    }

    const workoutData: WorkoutData = {
      type: workoutName,
      category: workoutCategory,
      duration: estimatedDuration,
      calories_burned: calories,
      sets: setsNum,
      reps: repsNum,
      met: metValue,
      custom_calories: useManualCalories
    };

    onSubmit(workoutData);
  };

  const exerciseType = selectedExercise?.type || 'custom';
  const totalReps = sets && reps ? parseInt(sets) * parseInt(reps) : 0;
  const estimatedDuration = sets ? Math.round(getEstimatedDuration(parseInt(sets), reps ? parseInt(reps) : undefined)) : 0;
  const workoutIntensity = estimatedCalories > 0 ? 
    getWorkoutIntensity(estimatedCalories, parseInt(sets), reps ? parseInt(reps) : undefined) : null;

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-6 flex items-center">
        <Clock className="w-5 h-5 mr-2 text-orange-600" />
        Add Workout
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Exercise Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Exercise Type
          </label>
          <div className="relative">
            <div className="absolute top-2 right-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                selectedExercise?.muscle === 'chest' ? 'bg-red-100 text-red-700' :
                selectedExercise?.muscle === 'back' ? 'bg-blue-100 text-blue-700' :
                selectedExercise?.muscle === 'arms' ? 'bg-purple-100 text-purple-700' :
                selectedExercise?.muscle === 'legs' ? 'bg-green-100 text-green-700' :
                selectedExercise?.muscle === 'shoulders' ? 'bg-orange-100 text-orange-700' :
                selectedExercise?.muscle === 'cardio' ? 'bg-pink-100 text-pink-700' :
                selectedExercise?.muscle === 'core' ? 'bg-indigo-100 text-indigo-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {selectedExercise ? selectedExercise.muscle : 'custom'}
              </span>
            </div>
          </div>
          <div className="mt-2">
            <p className="text-xs text-gray-500">
              {selectedExercise ? 
                `${selectedExercise.icon} ${selectedExercise.name} • MET ${selectedExercise.met} • ${selectedExercise.difficulty}` :
                'Select an exercise or add custom workout'
              }
            </p>
          </div>
        </div>

        {/* Exercise Selector Component */}
        <ExerciseSelector
          selectedExercise={selectedExercise}
          onExerciseSelect={onExerciseSelect}
          onCustomExercise={onCustomExercise}
        />

        {/* Custom Exercise MET Input */}
        {customExerciseName && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              MET Value (optional)
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="number"
                step="0.1"
                value={customMET}
                onChange={(e) => setCustomMET(e.target.value)}
                className="input-field flex-1"
                placeholder="Default: 4.0"
                min="1"
                max="20"
              />
              <div className="text-xs text-gray-500">
                Leave empty for default ({getDefaultMETValue('custom')})
              </div>
            </div>
          </div>
        )}

        {/* Sets and Reps */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sets <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={sets}
              onChange={(e) => setSets(e.target.value)}
              className="input-field"
              placeholder="Number of sets"
              min="1"
              max="50"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reps per set <span className="text-gray-400">(optional)</span>
            </label>
            <input
              type="number"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              className="input-field"
              placeholder="Reps per set"
              min="1"
              max="100"
            />
          </div>
        </div>

        {/* Total Reps Display */}
        {sets && reps && (
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-blue-700 font-medium">
                Total Reps
              </div>
              <div className="text-xl font-bold text-blue-800">
                {totalReps}
              </div>
            </div>
            <div className="text-xs text-blue-600 mt-1">
              {sets} sets × {reps} reps
            </div>
          </div>
        )}

        {/* Calories Calculation */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-gray-700">
              Calories Burned
            </label>
            <button
              type="button"
              onClick={() => setUseManualCalories(!useManualCalories)}
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center"
            >
              <Calculator className="w-4 h-4 mr-1" />
              {useManualCalories ? 'Use Auto' : 'Manual Entry'}
            </button>
          </div>

          {useManualCalories ? (
            <input
              type="number"
              value={manualCalories}
              onChange={(e) => setManualCalories(e.target.value)}
              className="input-field"
              placeholder="Enter calories manually"
              min="1"
              max="2000"
            />
          ) : (
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-sm text-blue-700 font-medium">
                    Estimated Calories
                  </div>
                  <div className="text-xs text-blue-600">
                    Based on sets, reps, and exercise intensity
                  </div>
                </div>
                <div className="text-2xl font-bold text-blue-800">
                  {estimatedCalories}
                </div>
              </div>
              
              {estimatedCalories === 0 ? (
                <div className="text-xs text-blue-600">
                  Enter sets to see estimate
                </div>
              ) : workoutIntensity ? (
                <div className="mt-2 flex items-center space-x-2">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    workoutIntensity.level === 'very-high' ? 'bg-red-100 text-red-700' :
                    workoutIntensity.level === 'high' ? 'bg-orange-100 text-orange-700' :
                    workoutIntensity.level === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                    workoutIntensity.level === 'low' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {workoutIntensity.description}
                  </div>
                  <div className="text-xs text-blue-600">
                    {workoutIntensity.caloriesPerMinute.toFixed(1)} cal/min
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Workout Summary */}
        {(sets && (selectedExercise || customExerciseName)) && (
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center mb-2">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Workout Summary</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Exercise:</span>
                <span className="ml-2 font-medium">
                  {selectedExercise ? selectedExercise.name : customExerciseName}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Category:</span>
                <span className="ml-2 font-medium capitalize">
                  {selectedExercise ? selectedExercise.muscle : 'custom'}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Sets:</span>
                <span className="ml-2 font-medium">{sets}</span>
              </div>
              <div>
                <span className="text-gray-500">Reps:</span>
                <span className="ml-2 font-medium">{reps || 'N/A'}</span>
              </div>
              {reps && (
                <div>
                  <span className="text-gray-500">Total Reps:</span>
                  <span className="ml-2 font-medium">{totalReps}</span>
                </div>
              )}
              <div>
                <span className="text-gray-500">Est. Duration:</span>
                <span className="ml-2 font-medium">{estimatedDuration} min</span>
              </div>
              <div>
                <span className="text-gray-500">Type:</span>
                <span className="ml-2 font-medium capitalize">{exerciseType}</span>
              </div>
              <div>
                <span className="text-gray-500">Calories:</span>
                <span className="ml-2 font-medium text-orange-600">
                  {useManualCalories && manualCalories ? manualCalories : estimatedCalories} cal
                </span>
              </div>
              {selectedExercise && (
                <div>
                  <span className="text-gray-500">MET:</span>
                  <span className="ml-2 font-medium">{selectedExercise.met}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MET Info */}
        {selectedExercise && (
          <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-start space-x-2">
              <Info className="w-4 h-4 text-gray-500 mt-0.5" />
              <div className="text-xs text-gray-600">
                <strong>MET {selectedExercise.met}</strong> - 
                {selectedExercise.met < 4 ? ' Light intensity' :
                 selectedExercise.met < 7 ? ' Moderate intensity' :
                 selectedExercise.met < 10 ? ' Vigorous intensity' :
                 ' Very vigorous intensity'}
                {selectedExercise.equipment !== 'bodyweight' && 
                 selectedExercise.equipment !== 'none' && 
                 ` • Requires ${selectedExercise.equipment}`}
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !sets || (!selectedExercise && !customExerciseName)}
          className="btn-primary w-full flex items-center justify-center"
        >
          {loading ? (
            'Adding Workout...'
          ) : (
            <>
              <Zap className="w-4 h-4 mr-2" />
              Add Workout
            </>
          )}
        </button>
      </form>
    </div>
  );
}
