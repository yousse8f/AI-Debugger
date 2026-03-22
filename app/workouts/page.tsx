'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { User, Workout } from '@/types';
import { Exercise } from '@/lib/exercises-data';
import { calculateCaloriesBurned } from '@/lib/exercises';
import { ArrowLeft, Plus, TrendingUp } from 'lucide-react';

// Import new components
import ExerciseSelector from '@/components/ExerciseSelector';
import WorkoutForm, { WorkoutData } from '@/components/WorkoutForm';
import WorkoutList from '@/components/WorkoutList';

export const dynamic = 'force-dynamic';

export default function WorkoutsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingWorkout, setAddingWorkout] = useState(false);
  
  // Exercise selection state
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [customExerciseName, setCustomExerciseName] = useState('');

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/auth');
        return;
      }

      // Fetch user data and today's workouts
      const [userResponse, workoutsResponse] = await Promise.all([
        supabase.from('users').select('*').eq('id', session.user.id).single(),
        supabase
          .from('workouts')
          .select('*')
          .eq('user_id', session.user.id)
          .eq('date', new Date().toISOString().split('T')[0])
          .order('created_at', { ascending: false })
      ]);

      if (userResponse.data) {
        setUser(userResponse.data);
      }

      if (workoutsResponse.data) {
        setWorkouts(workoutsResponse.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExerciseSelect = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setCustomExerciseName('');
  };

  const handleCustomExercise = (name: string) => {
    setCustomExerciseName(name);
    setSelectedExercise(null);
  };

  const handleAddWorkout = async (workoutData: WorkoutData) => {
    setAddingWorkout(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const today = new Date().toISOString().split('T')[0];
      
      const { error } = await supabase
        .from('workouts')
        .insert({
          user_id: session.user.id,
          ...workoutData,
          date: today,
        });

      if (error) {
        console.error('Error adding workout:', error);
        throw error;
      }

      // Reset form and refetch data
      setSelectedExercise(null);
      setCustomExerciseName('');
      await fetchUserData();
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setAddingWorkout(false);
    }
  };

  const handleDeleteWorkout = async (id: string) => {
    try {
      const { error } = await supabase
        .from('workouts')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting workout:', error);
      } else {
        await fetchUserData();
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Calculate summary stats
  const totalCaloriesBurned = workouts.reduce((sum, workout) => sum + workout.calories_burned, 0);
  const totalDuration = workouts.reduce((sum, workout) => sum + workout.duration, 0);
  const averageIntensity = totalDuration > 0 ? Math.round(totalCaloriesBurned / totalDuration * 10) / 10 : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your workouts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex items-center text-primary-600 hover:text-primary-700"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </button>
            <h1 className="text-xl font-semibold">Workouts</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Summary Stats */}
        <div className="card bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold mb-1">Today's Performance</h2>
              <div className="flex items-center space-x-4 text-orange-100">
                <div>
                  <div className="text-2xl font-bold">{totalCaloriesBurned}</div>
                  <div className="text-xs">calories burned</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{totalDuration}</div>
                  <div className="text-xs">minutes exercised</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{averageIntensity}</div>
                  <div className="text-xs">cal/min intensity</div>
                </div>
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-200" />
          </div>
        </div>

        {/* Workout Form */}
        <WorkoutForm
          user={user}
          selectedExercise={selectedExercise}
          customExerciseName={customExerciseName}
          onExerciseSelect={handleExerciseSelect}
          onCustomExercise={handleCustomExercise}
          onSubmit={handleAddWorkout}
          loading={addingWorkout}
        />

        {/* Workout List */}
        <WorkoutList
          workouts={workouts}
          onDeleteWorkout={handleDeleteWorkout}
        />

        {/* Quick Actions */}
        {workouts.length > 0 && (
          <div className="text-center">
            <button
              onClick={() => router.push('/dashboard')}
              className="btn-secondary"
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
