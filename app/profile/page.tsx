'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { User as UserType } from '@/types';
import { calculateCalories, calculateCaloriesWithBodyComposition, getBodyCompositionInsights } from '@/lib/calculations';
import TopNavigation from '@/components/TopNavigation';
import { ArrowLeft, CheckCircle, User, Activity, Target, TrendingUp, Edit2, Save } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserType>>({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/auth');
        return;
      }

      const { data: profile, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (error) {
        console.error('Error fetching profile:', error);
      } else if (profile) {
        setUser(profile);
        setFormData(profile);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from('users')
        .update({
          name: formData.name,
          age: formData.age,
          weight: formData.weight,
          height: formData.height,
          gender: formData.gender,
          activity_level: formData.activity_level,
          goal: formData.goal,
          body_fat_percentage: formData.body_fat_percentage,
          muscle_mass_percentage: formData.muscle_mass_percentage,
        })
        .eq('id', user.id);

      if (error) {
        console.error('Error updating profile:', error);
      } else {
        setUser({ ...user, ...formData });
        setShowSuccess(true);
        setIsEditing(false);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setFormData(user || {});
    setIsEditing(false);
  };

  const calculateMetrics = () => {
    if (!user) return null;

    let calculationResult;
    let insights;

    if (user.body_fat_percentage) {
      calculationResult = calculateCaloriesWithBodyComposition(
        user.weight,
        user.body_fat_percentage,
        user.activity_level,
        user.goal,
        user.muscle_mass_percentage
      );
      
      insights = getBodyCompositionInsights(
        user.weight,
        user.body_fat_percentage,
        calculationResult.leanMass
      );
    } else {
      calculationResult = calculateCalories(user);
    }

    return { calculationResult, insights };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <TopNavigation user={null} />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  const metrics = calculateMetrics();

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavigation user={user} />

      <div className="w-full px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Profile</h1>
              <p className="text-sm sm:text-base text-gray-600">Manage your personal information and fitness goals</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancelEdit}
                  className="px-3 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm sm:text-base"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 text-sm sm:text-base"
                  disabled={saving}
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 text-sm sm:text-base"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {showSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 flex items-center">
            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
            <span className="text-green-700 text-sm sm:text-base">Profile updated successfully!</span>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Personal Info */}
          <div className="xl:col-span-1 space-y-4 sm:space-y-6">
            {/* Personal Information Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center mb-4 sm:mb-6">
                <User className="w-5 h-5 text-blue-600 mr-2" />
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Personal Information</h2>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Email</label>
                  <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-900 text-sm sm:text-base truncate">{user?.email}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="Enter your name"
                    />
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base truncate">{user?.name || 'Not set'}</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Gender</label>
                  {isEditing ? (
                    <select
                      value={formData.gender || ''}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value as UserType['gender'] })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base capitalize">{user?.gender || 'Not set'}</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Age</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={formData.age || ''}
                      onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="Enter your age"
                      min="1"
                      max="120"
                    />
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base">{user?.age || 'Not set'} years</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Body Measurements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center mb-4 sm:mb-6">
                <Activity className="w-5 h-5 text-blue-600 mr-2" />
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Body Measurements</h2>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Weight (kg)</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={formData.weight || ''}
                      onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="Enter your weight"
                      step="0.1"
                      min="1"
                    />
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base">{user?.weight || 'Not set'} kg</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Height (cm)</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={formData.height || ''}
                      onChange={(e) => setFormData({ ...formData, height: parseFloat(e.target.value) || 0 })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="Enter your height"
                      min="1"
                    />
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base">{user?.height || 'Not set'} cm</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Body Fat % (optional)</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={formData.body_fat_percentage || ''}
                      onChange={(e) => setFormData({ ...formData, body_fat_percentage: parseFloat(e.target.value) || undefined })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="For more accurate calculations"
                      step="0.1"
                      min="0"
                      max="100"
                    />
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base">{user?.body_fat_percentage || 'Not set'}%</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Muscle Mass % (optional)</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={formData.muscle_mass_percentage || ''}
                      onChange={(e) => setFormData({ ...formData, muscle_mass_percentage: parseFloat(e.target.value) || undefined })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="For advanced calculations"
                      step="0.1"
                      min="0"
                      max="100"
                    />
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base">{user?.muscle_mass_percentage || 'Not set'}%</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Goals & Metrics */}
          <div className="xl:col-span-2 space-y-4 sm:space-y-6">
            {/* Fitness Goals */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center mb-4 sm:mb-6">
                <Target className="w-5 h-5 text-blue-600 mr-2" />
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Fitness Goals</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Activity Level</label>
                  {isEditing ? (
                    <select
                      value={formData.activity_level || ''}
                      onChange={(e) => setFormData({ ...formData, activity_level: e.target.value as UserType['activity_level'] })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    >
                      <option value="">Select activity level</option>
                      <option value="sedentary">Sedentary (Little or no exercise)</option>
                      <option value="light">Light (1-3 days/week)</option>
                      <option value="moderate">Moderate (3-5 days/week)</option>
                      <option value="active">Active (6-7 days/week)</option>
                      <option value="very_active">Very Active (Physical job)</option>
                    </select>
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base capitalize">
                        {user?.activity_level?.replace('_', ' ') || 'Not set'}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Goal</label>
                  {isEditing ? (
                    <select
                      value={formData.goal || ''}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value as UserType['goal'] })}
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    >
                      <option value="">Select your goal</option>
                      <option value="lose">Lose Weight</option>
                      <option value="maintain">Maintain Weight</option>
                      <option value="gain">Gain Weight</option>
                    </select>
                  ) : (
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-900 text-sm sm:text-base capitalize">{user?.goal || 'Not set'}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Calorie Analysis */}
            {metrics && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
                  <div className="flex items-center">
                    <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Calorie Analysis</h2>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium self-start sm:self-auto ${
                    metrics.calculationResult.method === 'katch-mcardle' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {metrics.calculationResult.method === 'katch-mcardle' ? 'Body Composition' : 'Standard Formula'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-xs sm:text-sm text-blue-700 font-medium mb-1">BMR</div>
                    <div className="text-xl sm:text-2xl font-bold text-blue-800">{metrics.calculationResult.bmr}</div>
                    <div className="text-xs text-blue-600 mt-1">Basal Metabolic Rate</div>
                  </div>

                  <div className="p-3 sm:p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-xs sm:text-sm text-purple-700 font-medium mb-1">TDEE</div>
                    <div className="text-xl sm:text-2xl font-bold text-purple-800">{metrics.calculationResult.tdee}</div>
                    <div className="text-xs text-purple-600 mt-1">Total Daily Energy</div>
                  </div>

                  <div className="p-3 sm:p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="text-xs sm:text-sm text-orange-700 font-medium mb-1">Target Calories</div>
                    <div className="text-xl sm:text-2xl font-bold text-orange-800">{metrics.calculationResult.targetCalories}</div>
                    <div className="text-xs text-orange-600 mt-1">Daily Target</div>
                  </div>
                </div>

                {'leanMass' in metrics.calculationResult && (
                  <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-xs sm:text-sm text-green-700 font-medium mb-1">Lean Body Mass</div>
                    <div className="text-xl sm:text-2xl font-bold text-green-800">{metrics.calculationResult.leanMass} kg</div>
                    <div className="text-xs text-green-600 mt-1">
                      {((metrics.calculationResult.leanMass / (user?.weight || 1)) * 100).toFixed(1)}% of total weight
                    </div>
                  </div>
                )}

                {metrics.insights && (
                  <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-sm sm:text-base font-medium text-gray-700 mb-2 sm:mb-3">Body Composition Analysis</div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 sm:mb-3 space-y-2 sm:space-y-0">
                      <span className="text-xs sm:text-sm text-gray-600">Category</span>
                      <span className={`px-2 py-1 rounded-full text-xs sm:text-sm font-medium ${
                        metrics.insights.category === 'Athletic' ? 'bg-green-100 text-green-700' :
                        metrics.insights.category === 'Fitness' ? 'bg-blue-100 text-blue-700' :
                        metrics.insights.category === 'Average' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {metrics.insights.category}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">{metrics.insights.description}</p>
                    {metrics.insights.recommendations.length > 0 && (
                      <div>
                        <div className="text-sm sm:text-base font-medium text-gray-700 mb-2">Recommendations</div>
                        <ul className="space-y-1">
                          {metrics.insights.recommendations.slice(0, 2).map((rec, index) => (
                            <li key={index} className="text-xs sm:text-sm text-gray-600 flex items-start">
                              <span className="text-blue-500 mr-1">•</span>
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
