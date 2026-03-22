-- Add new columns to workouts table for enhanced exercise tracking
-- Run this migration in Supabase SQL Editor

-- Add category column for muscle group classification
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS category TEXT;

-- Add MET column for calorie calculation reference
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS met NUMERIC(3,1);

-- Add sets column for strength training tracking
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS sets INTEGER;

-- Add reps column for strength training tracking
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS reps INTEGER;

-- Add custom_calories flag to track manual calorie entries
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS custom_calories BOOLEAN DEFAULT FALSE;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS workouts_category_idx ON workouts(category);
CREATE INDEX IF NOT EXISTS workouts_sets_reps_idx ON workouts(sets, reps);

-- Update existing records with default values
UPDATE workouts 
SET category = 'custom', 
    custom_calories = FALSE 
WHERE category IS NULL;

-- Add comments for documentation
COMMENT ON COLUMN workouts.category IS 'Muscle group category (chest, back, arms, legs, shoulders, cardio, core, custom)';
COMMENT ON COLUMN workouts.met IS 'MET value used for calorie calculation';
COMMENT ON COLUMN workouts.sets IS 'Number of sets for strength exercises';
COMMENT ON COLUMN workouts.reps IS 'Reps per set for strength exercises';
COMMENT ON COLUMN workouts.custom_calories IS 'Flag indicating if calories were manually entered by user';

-- Verify the columns were added
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'workouts' 
  AND table_schema = 'public'
ORDER BY ordinal_position;
