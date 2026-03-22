# Debug Body Composition Display Issue

## Problem
The BodyCompositionCard is not showing the metrics properly. Let's debug this step by step.

## Step 1: Check Database Migration

First, make sure you've run the database migration:

1. Go to Supabase Dashboard
2. Open SQL Editor
3. Run this query to check if columns exist:

```sql
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'users' 
  AND column_name IN ('body_fat_percentage', 'muscle_mass_percentage');
```

If the columns don't exist, run the migration:

```sql
ALTER TABLE users 
ADD COLUMN body_fat_percentage NUMERIC(5,2) 
CHECK (body_fat_percentage IS NULL OR (body_fat_percentage >= 0 AND body_fat_percentage <= 100));

ALTER TABLE users 
ADD COLUMN muscle_mass_percentage NUMERIC(5,2) 
CHECK (muscle_mass_percentage IS NULL OR (muscle_mass_percentage >= 0 AND muscle_mass_percentage <= 100));
```

## Step 2: Add Test Data

Add some test body composition data to see if it works:

```sql
UPDATE users 
SET body_fat_percentage = 20.5, muscle_mass_percentage = 40.0
WHERE email = 'your-email@example.com';
```

## Step 3: Debug the Component

The issue might be in the calculation logic. Let's add some debugging:

Open the browser console and check:
1. Is the user data loading correctly?
2. Are the body_fat_percentage values present?
3. Is the calculationResult returning the expected data?

## Step 4: Check Calculation Functions

Make sure these functions are working:
- `calculateCaloriesWithBodyComposition`
- `getBodyCompositionInsights`

## Quick Fix

If you want to see the metrics immediately, add some test data to your profile:
1. Go to Profile page
2. Click "Edit Profile"
3. Enter:
   - Body Fat %: 20.5
   - Muscle Mass %: 40.0
4. Click "Save"

This should trigger the body composition calculation and show the metrics.

## Expected Result

After adding body fat data, you should see:
- ✅ Green badge "Body Composition"
- ✅ Lean Body Mass card
- ✅ All metric cards with proper values
- ✅ Body Composition Analysis section
