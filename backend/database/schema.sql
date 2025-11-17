-- Create sponsors table
CREATE TABLE IF NOT EXISTS sponsors (
    id SERIAL PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    sponsor_type VARCHAR(50) NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    position VARCHAR(255),
    phone VARCHAR(50),
    email VARCHAR(255),
    telegram VARCHAR(100),
    linkedin VARCHAR(500),
    status VARCHAR(50) NOT NULL,
    responsible_by VARCHAR(255) NOT NULL,
    remark TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster searches
CREATE INDEX IF NOT EXISTS idx_company_name ON sponsors(company_name);
CREATE INDEX IF NOT EXISTS idx_status ON sponsors(status);
CREATE INDEX IF NOT EXISTS idx_sponsor_type ON sponsors(sponsor_type);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_sponsors_updated_at BEFORE UPDATE
    ON sponsors FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
