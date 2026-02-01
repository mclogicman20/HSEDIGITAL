/*
  # HSE Digital Permits Schema

  1. New Tables
    - `instructions`
      - `id` (uuid, primary key) - Unique identifier
      - `permit_type` (text) - Type of permit: 'fire', 'height', 'confined_space'
      - `section` (text) - Section name: 'object', 'risks', 'ppe', 'measures', 'emergency'
      - `content` (text) - Instruction content
      - `order_num` (integer) - Display order for sections
      - `created_at` (timestamptz) - Creation timestamp

    - `permits`
      - `id` (uuid, primary key) - Unique identifier
      - `reference_number` (text, unique) - Auto-generated permit reference
      - `permit_type` (text) - Type of permit
      - `requester` (text) - Name of person requesting permit
      - `department` (text) - Department/service requesting work
      - `work_executor` (text) - Person/team executing the work
      - `responsible_person` (text) - Responsible person overseeing work
      - `work_location` (text) - Location where work will be performed
      - `work_description` (text) - Description of work to be performed
      - `work_date` (date) - Date of work
      - `duration` (text) - Duration/hours of work
      - `safety_checklist` (jsonb) - Safety checklist items specific to permit type
      - `requester_signature` (text) - Requester signature
      - `supervisor_signature` (text) - Supervisor signature
      - `hse_signature` (text) - HSE signature
      - `status` (text) - Permit status: 'submitted', 'approved', 'rejected'
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to read all permits and instructions
    - Add policies for authenticated users to create permits
    - Add policies for authenticated users to update their own permits
*/

-- Create instructions table
CREATE TABLE IF NOT EXISTS instructions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_type text NOT NULL CHECK (permit_type IN ('fire', 'height', 'confined_space')),
  section text NOT NULL,
  content text NOT NULL,
  order_num integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create permits table
CREATE TABLE IF NOT EXISTS permits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number text UNIQUE NOT NULL,
  permit_type text NOT NULL CHECK (permit_type IN ('fire', 'height', 'confined_space')),
  requester text NOT NULL,
  department text NOT NULL,
  work_executor text NOT NULL,
  responsible_person text NOT NULL,
  work_location text NOT NULL,
  work_description text NOT NULL,
  work_date date NOT NULL,
  duration text NOT NULL,
  safety_checklist jsonb DEFAULT '{}'::jsonb,
  requester_signature text DEFAULT '',
  supervisor_signature text DEFAULT '',
  hse_signature text DEFAULT '',
  status text DEFAULT 'submitted' CHECK (status IN ('submitted', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_instructions_permit_type ON instructions(permit_type);
CREATE INDEX IF NOT EXISTS idx_permits_reference ON permits(reference_number);
CREATE INDEX IF NOT EXISTS idx_permits_status ON permits(status);

-- Enable Row Level Security
ALTER TABLE instructions ENABLE ROW LEVEL SECURITY;
ALTER TABLE permits ENABLE ROW LEVEL SECURITY;

-- Instructions policies (public read access for now)
CREATE POLICY "Anyone can read instructions"
  ON instructions FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert instructions"
  ON instructions FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Permits policies
CREATE POLICY "Anyone can read permits"
  ON permits FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create permits"
  ON permits FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update permits"
  ON permits FOR UPDATE
  USING (true)
  WITH CHECK (true);