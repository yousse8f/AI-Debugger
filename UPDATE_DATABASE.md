# Database Update Required

## Issue
The application is trying to use new columns (`category`, `met`, `custom_calories`) in the workouts table, but these columns don't exist in your Supabase database yet.

## Solution
You need to run the migration script to add these columns to your existing workouts table.

## Steps to Fix

### 1. Open Supabase Dashboard
- Go to your Supabase project dashboard
- Navigate to the SQL Editor

### 2. Run the Migration Script
Copy and execute this SQL in the Supabase SQL Editor:

```sql
-- Add new columns to workouts table for enhanced exercise tracking
-- Run this migration in Supabase SQL Editor

-- Add category column for muscle group classification
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS category TEXT;

-- Add MET column for calorie calculation reference
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS met NUMERIC(3,1);

-- Add custom_calories flag to track manual calorie entries
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS custom_calories BOOLEAN DEFAULT FALSE;

-- Create index for better performance on category queries
CREATE INDEX IF NOT EXISTS workouts_category_idx ON workouts(category);

-- Update existing records with default values
UPDATE workouts 
SET category = 'custom', 
    custom_calories = FALSE 
WHERE category IS NULL;

-- Add comments for documentation
COMMENT ON COLUMN workouts.category IS 'Muscle group category (chest, back, arms, legs, shoulders, cardio, core, custom)';
COMMENT ON COLUMN workouts.met IS 'MET value used for calorie calculation';
COMMENT ON COLUMN workouts.custom_calories IS 'Flag indicating if calories were manually entered by user';
```

### 3. Alternative: Use the Migration File
- Open the file: `supabase/migrations/add_workout_enhancements.sql`
- Copy the entire contents
- Paste into Supabase SQL Editor
- Click "Run"

### 4. Verify the Update
After running the migration, you can verify it worked by running:

```sql
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'workouts' 
  AND table_schema = 'public'
ORDER BY ordinal_position;
```

You should see the new columns:
- `category` (TEXT)
- `met` (NUMERIC)
- `custom_calories` (BOOLEAN)

## What These Columns Do

- **`category`**: Stores the muscle group (chest, back, arms, legs, shoulders, cardio, core, custom)
- **`met`**: Stores the MET value used for calorie calculations
- **`custom_calories`**: Boolean flag indicating if calories were entered manually

## After the Update

Once you run this migration, the workout tracking feature will work properly with:
- Exercise categorization
- MET-based calorie calculations
- Custom exercise support
- Manual calorie override options

The error should be resolved and you'll be able to add workouts successfully!
