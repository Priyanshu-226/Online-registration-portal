-- Add new columns to registrations table
ALTER TABLE registrations 
ADD COLUMN IF NOT EXISTS aadhar_number VARCHAR(12),
ADD COLUMN IF NOT EXISTS parents_phone VARCHAR(20);

-- Add comments for the new columns
COMMENT ON COLUMN registrations.aadhar_number IS 'Student Aadhar number (12 digits)';
COMMENT ON COLUMN registrations.parents_phone IS 'Parents contact phone number';

-- Create index for Aadhar number for faster searches (optional)
CREATE INDEX IF NOT EXISTS idx_registrations_aadhar ON registrations(aadhar_number);
