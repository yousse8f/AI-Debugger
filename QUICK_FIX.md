# 🔥 QUICK FIX - Database Schema Error

## Problem
Error: `Could not find the 'reps' column of 'workouts' in the schema cache`

## Solution - Run This SQL in Supabase

Go to your Supabase Dashboard → SQL Editor → run this:

```sql
-- Add missing columns to workouts table
ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS category TEXT;

ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS met NUMERIC(3,1);

ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS sets INTEGER;

ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS reps INTEGER;

ALTER TABLE workouts 
ADD COLUMN IF NOT EXISTS custom_calories BOOLEAN DEFAULT FALSE;

-- Update existing records
UPDATE workouts 
SET category = 'custom', 
    custom_calories = FALSE 
WHERE category IS NULL;
```

## Steps
1. Open Supabase Dashboard
2. Go to SQL Editor
3. Copy & paste the SQL above
4. Click "Run"
5. Refresh your app

## Result
✅ Workout tracking will work perfectly
✅ No more database errors
✅ Sets & reps tracking enabled

That's it! Your workout tracking will work after running this.
