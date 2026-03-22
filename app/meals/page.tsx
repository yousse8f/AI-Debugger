'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { User, Meal } from '@/types';
import { Plus, Trash2, Clock, Flame } from 'lucide-react';
import TopNavigation from '@/components/TopNavigation';

export default function MealsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingMeal, setAddingMeal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    calories: '',
    protein: '',
  });

  useEffect(() => {
    fetchUser();
    fetchMeals();
  }, []);

  const fetchUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const { data } = await supabase
        .from('users')
        .select('*')
        .eq('id', session.user.id)
        .single();
      setUser(data);
    }
  };

  const fetchMeals = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/auth');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    const { data } = await supabase
      .from('meals')
      .select('*')
      .eq('user_id', session.user.id)
      .eq('date', today)
      .order('created_at', { ascending: false });

    if (data) {
      setMeals(data);
    }
    setLoading(false);
  };

  const handleAddMeal = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingMeal(true);

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const today = new Date().toISOString().split('T')[0];
    
    const { error } = await supabase
      .from('meals')
      .insert({
        user_id: session.user.id,
        name: formData.name,
        calories: parseInt(formData.calories),
        protein: formData.protein ? parseFloat(formData.protein) : null,
        date: today,
      });

    if (error) {
      console.error('Error adding meal:', error);
    } else {
      setFormData({ name: '', calories: '', protein: '' });
      await fetchMeals();
    }
    setAddingMeal(false);
  };

  const handleDeleteMeal = async (id: string) => {
    const { error } = await supabase
      .from('meals')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting meal:', error);
    } else {
      await fetchMeals();
    }
  };

  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
  const totalProtein = meals.reduce((sum, meal) => sum + (meal.protein || 0), 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavigation user={user} />

      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">Meals</h1>
              <button
                onClick={() => router.push('/dashboard')}
                className="text-primary-600 hover:text-primary-700"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm mt-6">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Add Meal</h2>
              <div className="text-sm text-gray-600">
                Total: {totalCalories} cal{totalProtein > 0 && ` • ${totalProtein}g protein`}
              </div>
            </div>

            <form onSubmit={handleAddMeal} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meal Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                  placeholder="e.g., Breakfast, Lunch, Dinner"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Calories
                  </label>
                  <input
                    type="number"
                    value={formData.calories}
                    onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                    className="input-field"
                    placeholder="e.g., 250"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Protein (g) - optional
                  </label>
                  <input
                    type="number"
                    value={formData.protein}
                    onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                    className="input-field"
                    placeholder="e.g., 25"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={addingMeal}
                className="btn-primary w-full"
              >
                {addingMeal ? 'Adding...' : 'Add Meal'}
              </button>
            </form>
          </div>
        </div>

        <div className="bg-white shadow-sm mt-6">
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-4">Today's Meals</h2>
            {meals.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No meals recorded today</p>
            ) : (
              <div className="space-y-3">
                {meals.map((meal) => (
                  <div key={meal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{meal.name}</div>
                      <div className="text-sm text-gray-600">
                        {meal.calories} cal{meal.protein && ` • ${meal.protein}g protein`}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteMeal(meal.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
