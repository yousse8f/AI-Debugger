export interface Exercise {
  id: string;
  name: string;
  muscle: string;
  type: 'strength' | 'cardio';
  met: number; // Metabolic equivalent for calorie calculation
  icon: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: 'bodyweight' | 'dumbbells' | 'barbell' | 'machine' | 'cardio' | 'none';
}

export interface ExerciseCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export const EXERCISE_CATEGORIES: ExerciseCategory[] = [
  {
    id: 'chest',
    name: 'Chest',
    icon: '🏋️',
    color: 'bg-red-500',
    description: 'Upper body pushing exercises'
  },
  {
    id: 'back',
    name: 'Back',
    icon: '💪',
    color: 'bg-blue-500',
    description: 'Upper body pulling exercises'
  },
  {
    id: 'arms',
    name: 'Arms',
    icon: '💪',
    color: 'bg-purple-500',
    description: 'Biceps, triceps, and forearms'
  },
  {
    id: 'legs',
    name: 'Legs',
    icon: '🦵',
    color: 'bg-green-500',
    description: 'Lower body strength exercises'
  },
  {
    id: 'shoulders',
    name: 'Shoulders',
    icon: '🤸',
    color: 'bg-orange-500',
    description: 'Shoulder and upper back exercises'
  },
  {
    id: 'cardio',
    name: 'Cardio',
    icon: '🏃',
    color: 'bg-pink-500',
    description: 'Cardiovascular exercises'
  },
  {
    id: 'core',
    name: 'Core',
    icon: '🧘',
    color: 'bg-indigo-500',
    description: 'Abs and core stability'
  }
];

export const EXERCISES: Exercise[] = [
  // Chest Exercises
  {
    id: 'bench-press',
    name: 'Bench Press',
    muscle: 'chest',
    type: 'strength',
    met: 6.0,
    icon: '🏋️',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },
  {
    id: 'incline-bench-press',
    name: 'Incline Bench Press',
    muscle: 'chest',
    type: 'strength',
    met: 6.0,
    icon: '🏋️',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },
  {
    id: 'decline-bench-press',
    name: 'Decline Bench Press',
    muscle: 'chest',
    type: 'strength',
    met: 6.0,
    icon: '🏋️',
    difficulty: 'advanced',
    equipment: 'barbell'
  },
  {
    id: 'dumbbell-press',
    name: 'Dumbbell Press',
    muscle: 'chest',
    type: 'strength',
    met: 5.5,
    icon: '🏋️',
    difficulty: 'beginner',
    equipment: 'dumbbells'
  },
  {
    id: 'push-ups',
    name: 'Push-ups',
    muscle: 'chest',
    type: 'strength',
    met: 6.0,
    icon: '💪',
    difficulty: 'beginner',
    equipment: 'bodyweight'
  },
  {
    id: 'chest-fly',
    name: 'Chest Fly',
    muscle: 'chest',
    type: 'strength',
    met: 4.0,
    icon: '🦋',
    difficulty: 'intermediate',
    equipment: 'dumbbells'
  },
  {
    id: 'dips',
    name: 'Dips',
    muscle: 'chest',
    type: 'strength',
    met: 7.0,
    icon: '🎯',
    difficulty: 'intermediate',
    equipment: 'bodyweight'
  },
  {
    id: 'cable-crossover',
    name: 'Cable Crossover',
    muscle: 'chest',
    type: 'strength',
    met: 4.0,
    icon: '🔗',
    difficulty: 'intermediate',
    equipment: 'machine'
  },

  // Back Exercises
  {
    id: 'deadlift',
    name: 'Deadlift',
    muscle: 'back',
    type: 'strength',
    met: 8.0,
    icon: '💪',
    difficulty: 'advanced',
    equipment: 'barbell'
  },
  {
    id: 'pull-ups',
    name: 'Pull-ups',
    muscle: 'back',
    type: 'strength',
    met: 8.0,
    icon: '🎯',
    difficulty: 'intermediate',
    equipment: 'bodyweight'
  },
  {
    id: 'chin-ups',
    name: 'Chin-ups',
    muscle: 'back',
    type: 'strength',
    met: 8.0,
    icon: '🎯',
    difficulty: 'intermediate',
    equipment: 'bodyweight'
  },
  {
    id: 'bent-over-row',
    name: 'Bent Over Row',
    muscle: 'back',
    type: 'strength',
    met: 6.0,
    icon: '🏋️',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    muscle: 'back',
    type: 'strength',
    met: 5.0,
    icon: '🔽',
    difficulty: 'beginner',
    equipment: 'machine'
  },
  {
    id: 'seated-row',
    name: 'Seated Row',
    muscle: 'back',
    type: 'strength',
    met: 5.0,
    icon: '🚣',
    difficulty: 'beginner',
    equipment: 'machine'
  },
  {
    id: 't-bar-row',
    name: 'T-Bar Row',
    muscle: 'back',
    type: 'strength',
    met: 6.0,
    icon: '🏋️',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },
  {
    id: 'hyperextension',
    name: 'Hyperextension',
    muscle: 'back',
    type: 'strength',
    met: 4.0,
    icon: '🔄',
    difficulty: 'beginner',
    equipment: 'bodyweight'
  },

  // Arms Exercises
  {
    id: 'bicep-curls',
    name: 'Bicep Curls',
    muscle: 'arms',
    type: 'strength',
    met: 3.0,
    icon: '💪',
    difficulty: 'beginner',
    equipment: 'dumbbells'
  },
  {
    id: 'hammer-curls',
    name: 'Hammer Curls',
    muscle: 'arms',
    type: 'strength',
    met: 3.0,
    icon: '🔨',
    difficulty: 'beginner',
    equipment: 'dumbbells'
  },
  {
    id: 'tricep-dips',
    name: 'Tricep Dips',
    muscle: 'arms',
    type: 'strength',
    met: 5.0,
    icon: '🎯',
    difficulty: 'intermediate',
    equipment: 'bodyweight'
  },
  {
    id: 'tricep-pushdown',
    name: 'Tricep Pushdown',
    muscle: 'arms',
    type: 'strength',
    met: 4.0,
    icon: '🔽',
    difficulty: 'beginner',
    equipment: 'machine'
  },
  {
    id: 'skull-crushers',
    name: 'Skull Crushers',
    muscle: 'arms',
    type: 'strength',
    met: 4.0,
    icon: '💀',
    difficulty: 'intermediate',
    equipment: 'dumbbells'
  },
  {
    id: 'overhead-press',
    name: 'Overhead Press',
    muscle: 'arms',
    type: 'strength',
    met: 6.0,
    icon: '🏋️',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },
  {
    id: 'lateral-raises-arms',
    name: 'Lateral Raises',
    muscle: 'arms',
    type: 'strength',
    met: 5.0,
    icon: '💪',
    difficulty: 'beginner',
    equipment: 'dumbbells'
  },
  {
    id: 'preacher-curls',
    name: 'Preacher Curls',
    muscle: 'arms',
    type: 'strength',
    met: 3.0,
    icon: '🙏',
    difficulty: 'intermediate',
    equipment: 'machine'
  },

  // Legs Exercises
  {
    id: 'squats',
    name: 'Squats',
    muscle: 'legs',
    type: 'strength',
    met: 8.0,
    icon: '🦵',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },
  {
    id: 'front-squats',
    name: 'Front Squats',
    muscle: 'legs',
    type: 'strength',
    met: 8.0,
    icon: '🦵',
    difficulty: 'advanced',
    equipment: 'barbell'
  },
  {
    id: 'leg-press',
    name: 'Leg Press',
    muscle: 'legs',
    type: 'strength',
    met: 6.0,
    icon: '🦵',
    difficulty: 'beginner',
    equipment: 'machine'
  },
  {
    id: 'lunges',
    name: 'Lunges',
    muscle: 'legs',
    type: 'strength',
    met: 5.0,
    icon: '🦵',
    difficulty: 'beginner',
    equipment: 'dumbbells'
  },
  {
    id: 'leg-curls',
    name: 'Leg Curls',
    muscle: 'legs',
    type: 'strength',
    met: 4.0,
    icon: '🔄',
    difficulty: 'beginner',
    equipment: 'machine'
  },
  {
    id: 'leg-extensions',
    name: 'Leg Extensions',
    muscle: 'legs',
    type: 'strength',
    met: 4.0,
    icon: '🦵',
    difficulty: 'beginner',
    equipment: 'machine'
  },
  {
    id: 'calf-raises',
    name: 'Calf Raises',
    muscle: 'legs',
    type: 'strength',
    met: 3.0,
    icon: '🦵',
    difficulty: 'beginner',
    equipment: 'bodyweight'
  },
  {
    id: 'bulgarian-split-squats',
    name: 'Bulgarian Split Squats',
    muscle: 'legs',
    type: 'strength',
    met: 6.0,
    icon: '🦵',
    difficulty: 'advanced',
    equipment: 'dumbbells'
  },
  {
    id: 'romanian-deadlift',
    name: 'Romanian Deadlift',
    muscle: 'legs',
    type: 'strength',
    met: 6.0,
    icon: '💪',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },
  {
    id: 'hip-thrust',
    name: 'Hip Thrust',
    muscle: 'legs',
    type: 'strength',
    met: 5.0,
    icon: '🍑',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },

  // Shoulders Exercises
  {
    id: 'shoulder-press',
    name: 'Shoulder Press',
    muscle: 'shoulders',
    type: 'strength',
    met: 6.0,
    icon: '🤸',
    difficulty: 'intermediate',
    equipment: 'barbell'
  },
  {
    id: 'lateral-raises',
    name: 'Lateral Raises',
    muscle: 'shoulders',
    type: 'strength',
    met: 3.0,
    icon: '🤸',
    difficulty: 'beginner',
    equipment: 'dumbbells'
  },
  {
    id: 'front-raises',
    name: 'Front Raises',
    muscle: 'shoulders',
    type: 'strength',
    met: 3.0,
    icon: '🤸',
    difficulty: 'beginner',
    equipment: 'dumbbells'
  },
  {
    id: 'rear-delt-fly',
    name: 'Rear Delt Fly',
    muscle: 'shoulders',
    type: 'strength',
    met: 3.0,
    icon: '🦋',
    difficulty: 'intermediate',
    equipment: 'dumbbells'
  },
  {
    id: 'arnold-press',
    name: 'Arnold Press',
    muscle: 'shoulders',
    type: 'strength',
    met: 5.0,
    icon: '🏋️',
    difficulty: 'intermediate',
    equipment: 'dumbbells'
  },
  {
    id: 'face-pulls',
    name: 'Face Pulls',
    muscle: 'shoulders',
    type: 'strength',
    met: 4.0,
    icon: '🎯',
    difficulty: 'intermediate',
    equipment: 'machine'
  },
  {
    id: 'shrugs',
    name: 'Shrugs',
    muscle: 'shoulders',
    type: 'strength',
    met: 3.0,
    icon: '🤷',
    difficulty: 'beginner',
    equipment: 'dumbbells'
  },

  // Cardio Exercises
  {
    id: 'running',
    name: 'Running',
    muscle: 'cardio',
    type: 'cardio',
    met: 11.0,
    icon: '🏃',
    difficulty: 'intermediate',
    equipment: 'none'
  },
  {
    id: 'jogging',
    name: 'Jogging',
    muscle: 'cardio',
    type: 'cardio',
    met: 7.0,
    icon: '🏃',
    difficulty: 'beginner',
    equipment: 'none'
  },
  {
    id: 'sprinting',
    name: 'Sprinting',
    muscle: 'cardio',
    type: 'cardio',
    met: 14.0,
    icon: '⚡',
    difficulty: 'advanced',
    equipment: 'none'
  },
  {
    id: 'walking',
    name: 'Walking',
    muscle: 'cardio',
    type: 'cardio',
    met: 3.5,
    icon: '🚶',
    difficulty: 'beginner',
    equipment: 'none'
  },
  {
    id: 'cycling',
    name: 'Cycling',
    muscle: 'cardio',
    type: 'cardio',
    met: 8.0,
    icon: '🚴',
    difficulty: 'intermediate',
    equipment: 'cardio'
  },
  {
    id: 'swimming',
    name: 'Swimming',
    muscle: 'cardio',
    type: 'cardio',
    met: 10.0,
    icon: '🏊',
    difficulty: 'intermediate',
    equipment: 'none'
  },
  {
    id: 'jump-rope',
    name: 'Jump Rope',
    muscle: 'cardio',
    type: 'cardio',
    met: 11.0,
    icon: '🪢',
    difficulty: 'intermediate',
    equipment: 'none'
  },
  {
    id: 'rowing',
    name: 'Rowing',
    muscle: 'cardio',
    type: 'cardio',
    met: 7.0,
    icon: '🚣',
    difficulty: 'intermediate',
    equipment: 'cardio'
  },
  {
    id: 'elliptical',
    name: 'Elliptical',
    muscle: 'cardio',
    type: 'cardio',
    met: 5.0,
    icon: '🔄',
    difficulty: 'beginner',
    equipment: 'cardio'
  },
  {
    id: 'stair-climber',
    name: 'Stair Climber',
    muscle: 'cardio',
    type: 'cardio',
    met: 8.0,
    icon: '🪜',
    difficulty: 'intermediate',
    equipment: 'cardio'
  },
  {
    id: 'hiit',
    name: 'HIIT Workout',
    muscle: 'cardio',
    type: 'cardio',
    met: 12.0,
    icon: '🔥',
    difficulty: 'advanced',
    equipment: 'none'
  },
  {
    id: 'burpees',
    name: 'Burpees',
    muscle: 'cardio',
    type: 'cardio',
    met: 10.0,
    icon: '💥',
    difficulty: 'advanced',
    equipment: 'bodyweight'
  },

  // Core Exercises
  {
    id: 'plank',
    name: 'Plank',
    muscle: 'core',
    type: 'strength',
    met: 4.0,
    icon: '🧘',
    difficulty: 'beginner',
    equipment: 'bodyweight'
  },
  {
    id: 'crunches',
    name: 'Crunches',
    muscle: 'core',
    type: 'strength',
    met: 3.5,
    icon: '🧘',
    difficulty: 'beginner',
    equipment: 'bodyweight'
  },
  {
    id: 'sit-ups',
    name: 'Sit-ups',
    muscle: 'core',
    type: 'strength',
    met: 3.5,
    icon: '🧘',
    difficulty: 'beginner',
    equipment: 'bodyweight'
  },
  {
    id: 'leg-raises',
    name: 'Leg Raises',
    muscle: 'core',
    type: 'strength',
    met: 4.0,
    icon: '🦵',
    difficulty: 'intermediate',
    equipment: 'bodyweight'
  },
  {
    id: 'russian-twist',
    name: 'Russian Twist',
    muscle: 'core',
    type: 'strength',
    met: 3.5,
    icon: '🔄',
    difficulty: 'intermediate',
    equipment: 'bodyweight'
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    muscle: 'core',
    type: 'cardio',
    met: 8.0,
    icon: '🏔️',
    difficulty: 'intermediate',
    equipment: 'bodyweight'
  },
  {
    id: 'bicycle-crunches',
    name: 'Bicycle Crunches',
    muscle: 'core',
    type: 'strength',
    met: 4.0,
    icon: '🚴',
    difficulty: 'intermediate',
    equipment: 'bodyweight'
  },
  {
    id: 'hanging-leg-raise',
    name: 'Hanging Leg Raise',
    muscle: 'core',
    type: 'strength',
    met: 5.0,
    icon: '🎯',
    difficulty: 'advanced',
    equipment: 'bodyweight'
  }
];

export const POPULAR_EXERCISES = [
  'bench-press',
  'squats',
  'deadlift',
  'pull-ups',
  'push-ups',
  'running',
  'plank',
  'dips',
  'lunges',
  'bicep-curls'
];

export function getExercisesByCategory(category: string): Exercise[] {
  return EXERCISES.filter(ex => ex.muscle === category);
}

export function getExercisesByType(type: 'strength' | 'cardio'): Exercise[] {
  return EXERCISES.filter(ex => ex.type === type);
}

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES.find(ex => ex.id === id);
}

export function searchExercises(query: string): Exercise[] {
  const searchTerm = query.toLowerCase();
  return EXERCISES.filter(ex => 
    ex.name.toLowerCase().includes(searchTerm) ||
    ex.muscle.toLowerCase().includes(searchTerm)
  );
}
