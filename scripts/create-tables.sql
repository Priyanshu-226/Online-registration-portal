-- Create registrations table
CREATE TABLE IF NOT EXISTS registrations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    registration_id VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    father_name VARCHAR(255),
    mother_name VARCHAR(255),
    date_of_birth DATE,
    gender VARCHAR(10),
    category VARCHAR(20),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    permanent_address TEXT,
    state VARCHAR(100),
    district VARCHAR(100),
    pincode VARCHAR(10),
    branch VARCHAR(10) NOT NULL,
    roll_number VARCHAR(50) NOT NULL,
    jee_main_rank VARCHAR(20),
    class_12_percentage VARCHAR(10),
    visit_date DATE,
    status VARCHAR(20) DEFAULT 'submitted',
    documents_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create documents table
CREATE TABLE IF NOT EXISTS documents (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    registration_id VARCHAR(20) REFERENCES registrations(registration_id),
    document_name VARCHAR(255) NOT NULL,
    file_name VARCHAR(255),
    file_url TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_registrations_status ON registrations(status);
CREATE INDEX IF NOT EXISTS idx_registrations_branch ON registrations(branch);
CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON registrations(created_at);
CREATE INDEX IF NOT EXISTS idx_registrations_visit_date ON registrations(visit_date);
CREATE INDEX IF NOT EXISTS idx_documents_registration_id ON documents(registration_id);

-- Enable Row Level Security (RLS)
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (you may want to restrict this in production)
CREATE POLICY "Allow public read access on registrations" ON registrations FOR SELECT USING (true);
CREATE POLICY "Allow public insert access on registrations" ON registrations FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access on registrations" ON registrations FOR UPDATE USING (true);

CREATE POLICY "Allow public read access on documents" ON documents FOR SELECT USING (true);
CREATE POLICY "Allow public insert access on documents" ON documents FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access on documents" ON documents FOR UPDATE USING (true);
