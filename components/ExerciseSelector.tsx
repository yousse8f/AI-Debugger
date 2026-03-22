import { useState } from 'react';
import { 
  Exercise, 
  EXERCISES, 
  EXERCISE_CATEGORIES, 
  POPULAR_EXERCISES,
  getExercisesByCategory,
  searchExercises 
} from '@/lib/exercises-data';
import { ChevronDown, Search, Plus, Filter, X } from 'lucide-react';

interface ExerciseSelectorProps {
  selectedExercise: Exercise | null;
  onExerciseSelect: (exercise: Exercise) => void;
  onCustomExercise: (name: string) => void;
}

export default function ExerciseSelector({ 
  selectedExercise, 
  onExerciseSelect, 
  onCustomExercise 
}: ExerciseSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customExerciseName, setCustomExerciseName] = useState('');
  const [activeTab, setActiveTab] = useState<'popular' | 'categories' | 'search'>('popular');

  // Filter exercises based on search and category
  const getFilteredExercises = () => {
    let exercises = EXERCISES;
    
    if (selectedCategory !== 'all') {
      exercises = getExercisesByCategory(selectedCategory);
    }
    
    if (searchTerm) {
      exercises = searchExercises(searchTerm).filter(ex => 
        selectedCategory === 'all' || ex.muscle === selectedCategory
      );
    }
    
    return exercises;
  };

  const popularExercises = EXERCISES.filter(ex => POPULAR_EXERCISES.includes(ex.id));

  const handleCustomExerciseSubmit = () => {
    if (customExerciseName.trim()) {
      onCustomExercise(customExerciseName.trim());
      setCustomExerciseName('');
      setShowCustomInput(false);
      setIsOpen(false);
    }
  };

  const handleExerciseClick = (exercise: Exercise) => {
    onExerciseSelect(exercise);
    setIsOpen(false);
    setSearchTerm('');
    setSelectedCategory('all');
  };

  return (
    <div className="relative">
      {/* Selected Exercise Display */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full input-field text-left flex items-center justify-between"
      >
        <div className="flex items-center flex-1">
          {selectedExercise ? (
            <>
              <span className="text-xl mr-3">{selectedExercise.icon}</span>
              <div className="flex-1">
                <div className="font-medium text-gray-900">{selectedExercise.name}</div>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <span className="capitalize">{selectedExercise.muscle}</span>
                  <span>•</span>
                  <span className="capitalize">{selectedExercise.type}</span>
                  <span>•</span>
                  <span>MET {selectedExercise.met}</span>
                </div>
              </div>
            </>
          ) : (
            <span className="text-gray-500">Select an exercise</span>
          )}
        </div>
        <ChevronDown className={`w-5 h-5 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('popular')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'popular' 
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-500' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Popular
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'categories' 
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-500' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Categories
            </button>
            <button
              onClick={() => setActiveTab('search')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'search' 
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-500' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Search
            </button>
          </div>

          {/* Popular Tab */}
          {activeTab === 'popular' && (
            <div className="p-4">
              <div className="max-h-64 overflow-y-auto">
                {popularExercises.map((exercise) => (
                  <button
                    key={`${exercise.id}-popular`}
                    onClick={() => handleExerciseClick(exercise)}
                    className="flex items-center p-3 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-300"
                  >
                    <span className="text-lg mr-2">{exercise.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{exercise.name}</div>
                      <div className="text-xs text-gray-500 capitalize">{exercise.muscle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Categories Tab */}
          {activeTab === 'categories' && (
            <div className="p-4">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 mb-4">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    selectedCategory === 'all' 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  All Exercises
                </button>
                {EXERCISE_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      selectedCategory === category.id 
                        ? 'bg-primary-500 text-white' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {category.icon} {category.name}
                  </button>
                ))}
              </div>

              {/* Exercises in Selected Category */}
              <div className="max-h-48 overflow-y-auto">
                {getFilteredExercises().length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No exercises found in this category
                  </div>
                ) : (
                  <div className="space-y-1">
                    {getFilteredExercises().map((exercise) => (
                      <button
                        key={`${exercise.id}-category`}
                        onClick={() => handleExerciseClick(exercise)}
                        className="w-full flex items-center p-3 text-left hover:bg-gray-50 transition-colors rounded-lg"
                      >
                        <span className="text-lg mr-3">{exercise.icon}</span>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{exercise.name}</div>
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <span className="capitalize">{exercise.type}</span>
                            <span>•</span>
                            <span>MET {exercise.met}</span>
                            <span>•</span>
                            <span className="capitalize">{exercise.difficulty}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Search Tab */}
          {activeTab === 'search' && (
            <div className="p-4">
              {/* Search Input */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search exercises..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  autoFocus
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Results */}
              <div className="max-h-48 overflow-y-auto">
                {getFilteredExercises().length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No exercises found for "{searchTerm}"
                  </div>
                ) : (
                  <div className="space-y-1">
                    {getFilteredExercises().map((exercise) => (
                      <button
                        key={`${exercise.id}-search`}
                        onClick={() => handleExerciseClick(exercise)}
                        className="w-full flex items-center p-3 text-left hover:bg-gray-50 transition-colors rounded-lg"
                      >
                        <span className="text-lg mr-3">{exercise.icon}</span>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{exercise.name}</div>
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <span className="capitalize">{exercise.muscle}</span>
                            <span>•</span>
                            <span className="capitalize">{exercise.type}</span>
                            <span>•</span>
                            <span>MET {exercise.met}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Custom Exercise Option */}
          <div className="p-4 border-t bg-gray-50">
            {!showCustomInput ? (
              <button
                onClick={() => setShowCustomInput(true)}
                className="w-full flex items-center justify-center p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Custom Exercise
              </button>
            ) : (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Enter custom exercise name..."
                  value={customExerciseName}
                  onChange={(e) => setCustomExerciseName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  autoFocus
                />
                <div className="flex space-x-2">
                  <button
                    onClick={handleCustomExerciseSubmit}
                    className="flex-1 btn-primary text-sm"
                  >
                    Add Exercise
                  </button>
                  <button
                    onClick={() => {
                      setShowCustomInput(false);
                      setCustomExerciseName('');
                    }}
                    className="flex-1 btn-secondary text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
