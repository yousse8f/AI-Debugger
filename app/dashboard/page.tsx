'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { User, Meal, Workout, DailyStats } from '@/types';
import { calculateCalories } from '@/lib/calculations';

// Import components
import TopNavigation from '@/components/TopNavigation';
import DashboardHeader from '@/components/DashboardHeader';
import CaloriesCard from '@/components/CaloriesCard';
import QuickActions from '@/components/QuickActions';
import MealsSection from '@/components/MealsSection';
import WorkoutsSection from '@/components/WorkoutsSection';
import StatsSection from '@/components/StatsSection';
import AIAssistantCard from '@/components/AIAssistantCard';
import BodyCompositionCard from '@/components/BodyCompositionCard';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [dailyStats, setDailyStats] = useState<DailyStats>({
    consumed: 0,
    burned: 0,
    net: 0,
    tdee: 0,
    remaining: 0,
  });
  const [meals, setMeals] = useState<Meal[]>([]);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [loadingSuggestion, setLoadingSuggestion] = useState(false);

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

      const [userResponse, mealsResponse, workoutsResponse] = await Promise.all([
        supabase.from('users').select('*').eq('id', session.user.id).single(),
        supabase.from('meals').select('*').eq('user_id', session.user.id).eq('date', new Date().toISOString().split('T')[0]),
        supabase.from('workouts').select('*').eq('user_id', session.user.id).eq('date', new Date().toISOString().split('T')[0]),
      ]);

      if (userResponse.data) {
        setUser(userResponse.data);
        setMeals(mealsResponse.data || []);
        setWorkouts(workoutsResponse.data || []);
        
        const tdee = calculateCalories(userResponse.data).tdee;
        const dailyTarget = calculateCalories(userResponse.data).targetCalories;
        
        const consumed = mealsResponse.data?.reduce((sum, meal) => sum + meal.calories, 0) || 0;
        const burned = workoutsResponse.data?.reduce((sum, workout) => sum + workout.calories_burned, 0) || 0;
        const net = consumed - burned;
        const remaining = dailyTarget - net;

        setDailyStats({
          consumed,
          burned,
          net,
          tdee,
          remaining,
        });
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/auth');
  };

  const getAISuggestion = async () => {
    if (!user || dailyStats.remaining <= 0) return;
    
    setLoadingSuggestion(true);
    try {
      const response = await fetch('/api/ai-suggestion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ remainingCalories: dailyStats.remaining }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setAiSuggestion(data.suggestion);
      }
    } catch (error) {
      console.error('Error getting AI suggestion:', error);
      setAiSuggestion('Try a balanced meal with lean protein and vegetables!');
    } finally {
      setLoadingSuggestion(false);
    }
  };

  const handleDeleteMeal = async (id: string) => {
    try {
      const { error } = await supabase.from('meals').delete().eq('id', id);
      if (!error) {
        await fetchUserData();
      }
    } catch (error) {
      console.error('Error deleting meal:', error);
    }
  };

  const handleDeleteWorkout = async (id: string) => {
    try {
      const { error } = await supabase.from('workouts').delete().eq('id', id);
      if (!error) {
        await fetchUserData();
      }
    } catch (error) {
      console.error('Error deleting workout:', error);
    }
  };

  const dailyTarget = user ? calculateCalories(user).targetCalories : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavigation user={user} />

      <div className="w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Welcome Header - Mobile optimized */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">
                Welcome back, {user?.email?.split('@')[0] || 'User'}! 👋
              </h1>
              <p className="text-blue-100 text-sm sm:text-base">
                Here's your fitness overview for today
              </p>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-xs sm:text-sm text-blue-100">Today's Date</div>
              <div className="text-base sm:text-lg font-semibold">
                {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </div>
            </div>
          </div>
        </div>

        {/* Main Stats Grid - Mobile first */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Calories Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4 sm:p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2 sm:mb-4">
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-lg sm:text-2xl">🔥</span>
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                Today
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-xs sm:text-sm text-gray-600">Calories Consumed</p>
              <p className="text-lg sm:text-2xl font-bold text-gray-900">{dailyStats.consumed}</p>
              <p className="text-xs text-green-600">Target: {dailyTarget} cal</p>
            </div>
            <div className="mt-2 sm:mt-4">
              <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                <div 
                  className="bg-orange-500 h-1.5 sm:h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min((dailyStats.consumed / dailyTarget) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Workouts Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4 sm:p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2 sm:mb-4">
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-lg sm:text-2xl">💪</span>
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                Today
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-xs sm:text-sm text-gray-600">Calories Burned</p>
              <p className="text-lg sm:text-2xl font-bold text-gray-900">{dailyStats.burned}</p>
              <p className="text-xs text-blue-600">{workouts.length} workouts</p>
            </div>
            <div className="mt-2 sm:mt-4">
              <button
                onClick={() => router.push('/workouts')}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                Add Workout →
              </button>
            </div>
          </div>

          {/* Net Calories Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4 sm:p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2 sm:mb-4">
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-lg sm:text-2xl">⚖️</span>
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                Net
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-xs sm:text-sm text-gray-600">Net Calories</p>
              <p className={`text-lg sm:text-2xl font-bold ${dailyStats.net > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                {dailyStats.net > 0 ? '+' : ''}{dailyStats.net}
              </p>
              <p className="text-xs text-purple-600">
                {dailyStats.remaining > 0 ? `${dailyStats.remaining} remaining` : 'Goal reached!'}
              </p>
            </div>
          </div>

          {/* Streak Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4 sm:p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2 sm:mb-4">
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-lg sm:text-2xl">🔥</span>
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                Streak
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-xs sm:text-sm text-gray-600">Current Streak</p>
              <p className="text-lg sm:text-2xl font-bold text-gray-900">7 days</p>
              <p className="text-xs text-green-600">Personal best: 14 days</p>
            </div>
          </div>
        </div>

        {/* Main Content Grid - Mobile first */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Body Composition & Quick Actions */}
          <div className="lg:col-span-1 space-y-4 sm:space-y-6">
            {/* Body Composition Analysis */}
            <BodyCompositionCard user={user} />

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                <span className="mr-2 text-sm sm:text-base">⚡</span>
                Quick Actions
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <button
                  onClick={() => router.push('/meals')}
                  className="w-full flex items-center justify-between p-2 sm:p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors group"
                >
                  <div className="flex items-center">
                    <span className="text-lg sm:text-xl mr-2 sm:mr-3">🍽️</span>
                    <span className="font-medium text-gray-700 text-sm sm:text-base">Add Meal</span>
                  </div>
                  <span className="text-orange-600 group-hover:translate-x-1 transition-transform text-sm sm:text-base">→</span>
                </button>

                <button
                  onClick={() => router.push('/workouts')}
                  className="w-full flex items-center justify-between p-2 sm:p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
                >
                  <div className="flex items-center">
                    <span className="text-lg sm:text-xl mr-2 sm:mr-3">💪</span>
                    <span className="font-medium text-gray-700 text-sm sm:text-base">Log Workout</span>
                  </div>
                  <span className="text-blue-600 group-hover:translate-x-1 transition-transform text-sm sm:text-base">→</span>
                </button>

                <button
                  onClick={() => router.push('/analytics')}
                  className="w-full flex items-center justify-between p-2 sm:p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group"
                >
                  <div className="flex items-center">
                    <span className="text-lg sm:text-xl mr-2 sm:mr-3">📊</span>
                    <span className="font-medium text-gray-700 text-sm sm:text-base">View Analytics</span>
                  </div>
                  <span className="text-purple-600 group-hover:translate-x-1 transition-transform text-sm sm:text-base">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Meals & Workouts */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Today's Meals */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex items-center">
                  <span className="mr-2 text-sm sm:text-base">🍽️</span>
                  Today's Meals
                </h3>
                <button
                  onClick={() => router.push('/meals')}
                  className="text-xs sm:text-sm text-orange-600 hover:text-orange-700 font-medium"
                >
                  View All →
                </button>
              </div>
              
              {meals.length === 0 ? (
                <div className="text-center py-6 sm:py-8 text-gray-500">
                  <span className="text-3xl sm:text-4xl mb-2 block">🍽️</span>
                  <p className="text-xs sm:text-sm">No meals logged today</p>
                  <button
                    onClick={() => router.push('/meals')}
                    className="mt-3 text-xs sm:text-sm text-orange-600 hover:text-orange-700 font-medium"
                  >
                    Add Your First Meal
                  </button>
                </div>
              ) : (
                <div className="space-y-2 sm:space-y-3">
                  {meals.slice(0, 3).map((meal) => (
                    <div key={meal.id} className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center flex-1 min-w-0">
                        <span className="text-lg sm:text-xl mr-2 sm:mr-3 flex-shrink-0">🍴</span>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-gray-900 text-sm sm:text-base truncate">{meal.name}</p>
                          <p className="text-xs text-gray-500">
                            {meal.calories} cal{meal.protein && ` • ${meal.protein}g protein`}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteMeal(meal.id)}
                        className="text-red-500 hover:text-red-700 p-1 flex-shrink-0"
                      >
                        <span className="text-sm sm:text-base">✕</span>
                      </button>
                    </div>
                  ))}
                  {meals.length > 3 && (
                    <div className="text-center pt-2">
                      <button
                        onClick={() => router.push('/meals')}
                        className="text-xs sm:text-sm text-gray-600 hover:text-gray-700"
                      >
                        View {meals.length - 3} more meals
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Today's Workouts */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex items-center">
                  <span className="mr-2 text-sm sm:text-base">💪</span>
                  Today's Workouts
                </h3>
                <button
                  onClick={() => router.push('/workouts')}
                  className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  View All →
                </button>
              </div>
              
              {workouts.length === 0 ? (
                <div className="text-center py-6 sm:py-8 text-gray-500">
                  <span className="text-3xl sm:text-4xl mb-2 block">💪</span>
                  <p className="text-xs sm:text-sm">No workouts logged today</p>
                  <button
                    onClick={() => router.push('/workouts')}
                    className="mt-3 text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Log Your First Workout
                  </button>
                </div>
              ) : (
                <div className="space-y-2 sm:space-y-3">
                  {workouts.slice(0, 3).map((workout) => (
                    <div key={workout.id} className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center flex-1 min-w-0">
                        <span className="text-lg sm:text-xl mr-2 sm:mr-3 flex-shrink-0">🏋️</span>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-gray-900 text-sm sm:text-base truncate">{workout.type}</p>
                          <p className="text-xs text-gray-500">
                            {workout.duration} min • {workout.calories_burned} cal burned
                            {workout.sets && workout.reps && ` • ${workout.sets}×${workout.reps}`}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteWorkout(workout.id)}
                        className="text-red-500 hover:text-red-700 p-1 flex-shrink-0"
                      >
                        <span className="text-sm sm:text-base">✕</span>
                      </button>
                    </div>
                  ))}
                  {workouts.length > 3 && (
                    <div className="text-center pt-2">
                      <button
                        onClick={() => router.push('/workouts')}
                        className="text-xs sm:text-sm text-gray-600 hover:text-gray-700"
                      >
                        View {workouts.length - 3} more workouts
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Progress Overview - Mobile optimized */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
            <span className="mr-2 text-sm sm:text-base">📈</span>
            Weekly Progress
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-orange-600">2,450</div>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Avg Daily Calories</p>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600">5</div>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Workouts This Week</p>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-600">-0.8 kg</div>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Weight Change</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Quick Actions */}
      <QuickActions />
    </div>
  );
}
