-- Add class_10_percentage column and rename roll_number to class_10_percentage
ALTER TABLE registrations 
ADD COLUMN IF NOT EXISTS class_10_percentage VARCHAR(10);

-- Remove roll_number column if it exists (optional - you may want to keep existing data)
-- ALTER TABLE registrations DROP COLUMN IF EXISTS roll_number;

-- Add comment for the new column
COMMENT ON COLUMN registrations.class_10_percentage IS 'Student Class 10 percentage';

-- Create index for class 10 percentage for faster searches (optional)
CREATE INDEX IF NOT EXISTS idx_registrations_class10 ON registrations(class_10_percentage);
