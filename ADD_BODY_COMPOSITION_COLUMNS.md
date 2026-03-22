# Add Body Composition Columns to Database

## Problem
The Profile page is trying to save `body_fat_percentage` and `muscle_mass_percentage` columns, but these columns don't exist in the `users` table in Supabase.

## Solution
Run the following SQL migration in your Supabase SQL Editor to add the missing columns:

### 📋 **Steps to Fix:**

1. **Open Supabase Dashboard**
   - Go to https://supabase.com/dashboard
   - Select your project

2. **Open SQL Editor**
   - In the left sidebar, click on "SQL Editor"
   - Click "New query"

3. **Run the Migration**
   - Copy the SQL below and paste it into the editor
   - Click "Run" to execute

### 🗄️ **SQL Migration Script:**

```sql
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
```

### ✅ **What This Does:**

1. **Adds `body_fat_percentage` column:**
   - Type: `NUMERIC(5,2)` (supports values like 15.75)
   - Optional: Allows NULL values
   - Validation: Must be between 0-100 if provided

2. **Adds `muscle_mass_percentage` column:**
   - Type: `NUMERIC(5,2)` (supports values like 35.50)
   - Optional: Allows NULL values
   - Validation: Must be between 0-100 if provided

3. **Performance Optimization:**
   - Creates indexes for faster queries
   - Only indexes non-null values

4. **Documentation:**
   - Adds helpful comments explaining the purpose

### 🎯 **After Running Migration:**

- ✅ Profile page will work without errors
- ✅ Users can input body fat percentage
- ✅ Advanced calorie calculations will work
- ✅ Katch-McArdle formula will be used when body fat is provided

### 🔧 **Verification:**

After running the migration, you can verify the columns were added by running:

```sql
-- Check the table structure
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'users' 
  AND column_name IN ('body_fat_percentage', 'muscle_mass_percentage');
```

### ⚠️ **Important Notes:**

- These columns are **optional** - existing users won't be affected
- New users can choose to provide these values for more accurate calculations
- The app will automatically use the appropriate calculation method based on available data

Run this migration and the Profile page will work perfectly! 🚀
