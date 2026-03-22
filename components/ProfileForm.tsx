import { useState } from 'react';
import { User } from '@/types';
import { Save, X, Edit2, Check } from 'lucide-react';

interface ProfileFormProps {
  user: User | null;
  onSave: (data: Partial<User>) => Promise<void>;
  loading: boolean;
}

export default function ProfileForm({ user, onSave, loading }: ProfileFormProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    age: user?.age?.toString() || '',
    weight: user?.weight?.toString() || '',
    height: user?.height?.toString() || '',
    gender: user?.gender || 'male' as 'male' | 'female' | 'other',
    goal: user?.goal || 'maintain' as 'lose' | 'maintain' | 'gain',
    activity_level: user?.activity_level || 'moderate' as 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active',
  });

  const handleSave = async () => {
    const updates: Partial<User> = {
      age: formData.age ? parseInt(formData.age) : undefined,
      weight: formData.weight ? parseFloat(formData.weight) : undefined,
      height: formData.height ? parseFloat(formData.height) : undefined,
      gender: formData.gender,
      goal: formData.goal,
      activity_level: formData.activity_level,
    };

    await onSave(updates);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      age: user?.age?.toString() || '',
      weight: user?.weight?.toString() || '',
      height: user?.height?.toString() || '',
      gender: user?.gender || 'male',
      goal: user?.goal || 'maintain',
      activity_level: user?.activity_level || 'moderate',
    });
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Edit Profile</h2>
          <button
            onClick={() => setIsEditing(true)}
            className="btn-primary flex items-center px-4 py-2"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </button>
        </div>
        <p className="text-gray-600 text-sm">
          Update your personal information to get accurate calorie calculations.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">Edit Profile</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCancel}
            disabled={loading}
            className="btn-secondary flex items-center px-4 py-2"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="btn-primary flex items-center px-4 py-2"
          >
            {loading ? (
              'Saving...'
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className="input-field"
              min="1"
              max="120"
              placeholder="Enter your age"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gender
            </label>
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
              className="input-field"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Weight (kg)
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
              className="input-field"
              min="1"
              max="500"
              placeholder="Enter your weight"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Height (cm)
            </label>
            <input
              type="number"
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: e.target.value })}
              className="input-field"
              min="1"
              max="300"
              placeholder="Enter your height"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fitness Goal
            </label>
            <select
              value={formData.goal}
              onChange={(e) => setFormData({ ...formData, goal: e.target.value as any })}
              className="input-field"
            >
              <option value="lose">Lose Weight</option>
              <option value="maintain">Maintain Weight</option>
              <option value="gain">Gain Weight</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Activity Level
            </label>
            <select
              value={formData.activity_level}
              onChange={(e) => setFormData({ ...formData, activity_level: e.target.value as any })}
              className="input-field"
            >
              <option value="sedentary">Sedentary (little to no exercise)</option>
              <option value="light">Lightly Active (1-3 days/week)</option>
              <option value="moderate">Moderately Active (3-5 days/week)</option>
              <option value="active">Very Active (6-7 days/week)</option>
              <option value="very_active">Extremely Active (twice per day)</option>
            </select>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <Check className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="text-sm text-blue-800">
              <strong>Tip:</strong> Accurate information helps us calculate your daily calorie needs more precisely. 
              Your BMR and TDEE will update automatically after saving.
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
