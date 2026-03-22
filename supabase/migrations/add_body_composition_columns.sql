-- Add body composition columns to users table
-- This migration adds support for advanced calorie calculations using body composition

-- Add body_fat_percentage column (optional, allows null for users who don't know their body fat)
ALTER TABLE users 
ADD COLUMN body_fat_percentage NUMERIC(5,2) 
CHECK (body_fat_percentage IS NULL OR (body_fat_percentage >= 0 AND body_fat_percentage <= 100));

-- Add muscle_mass_percentage column (optional, allows null for users who don't know their muscle mass)
ALTER TABLE users 
ADD COLUMN muscle_mass_percentage NUMERIC(5,2) 
CHECK (muscle_mass_percentage IS NULL OR (muscle_mass_percentage >= 0 AND muscle_mass_percentage <= 100));

-- Add comments for documentation
COMMENT ON COLUMN users.body_fat_percentage IS 'Body fat percentage (0-100). Optional field for advanced calorie calculations using Katch-McArdle formula.';
COMMENT ON COLUMN users.muscle_mass_percentage IS 'Muscle mass percentage (0-100). Optional field for enhanced metabolic rate calculations.';

-- Create index for better query performance (optional)
CREATE INDEX idx_users_body_fat ON users(body_fat_percentage) WHERE body_fat_percentage IS NOT NULL;
CREATE INDEX idx_users_muscle_mass ON users(muscle_mass_percentage) WHERE muscle_mass_percentage IS NOT NULL;
