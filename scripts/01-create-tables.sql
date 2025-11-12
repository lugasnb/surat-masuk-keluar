-- Create letters table for incoming and outgoing letters
CREATE TABLE IF NOT EXISTS letters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  number VARCHAR(50) NOT NULL UNIQUE,
  date DATE NOT NULL,
  sender VARCHAR(255),
  recipient VARCHAR(255),
  subject VARCHAR(500) NOT NULL,
  description TEXT,
  type VARCHAR(20) NOT NULL CHECK (type IN ('incoming', 'outgoing')),
  status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'received')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create dispositions table for routing/assignments
CREATE TABLE IF NOT EXISTS dispositions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  letter_id UUID NOT NULL REFERENCES letters(id) ON DELETE CASCADE,
  letter_number VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  assigned_to VARCHAR(255) NOT NULL,
  instructions TEXT,
  target_date DATE,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_letters_type ON letters(type);
CREATE INDEX IF NOT EXISTS idx_letters_status ON letters(status);
CREATE INDEX IF NOT EXISTS idx_letters_date ON letters(date);
CREATE INDEX IF NOT EXISTS idx_letters_number ON letters(number);
CREATE INDEX IF NOT EXISTS idx_dispositions_letter_id ON dispositions(letter_id);
CREATE INDEX IF NOT EXISTS idx_dispositions_status ON dispositions(status);
CREATE INDEX IF NOT EXISTS idx_dispositions_target_date ON dispositions(target_date);
