import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type PermitType = 'fire' | 'height' | 'confined_space';

export interface Instruction {
  id: string;
  permit_type: PermitType;
  section: string;
  content: string;
  order_num: number;
  created_at: string;
}

export interface Permit {
  id: string;
  reference_number: string;
  permit_type: PermitType;
  requester: string;
  department: string;
  work_executor: string;
  responsible_person: string;
  work_location: string;
  work_description: string;
  work_date: string;
  duration: string;
  safety_checklist: Record<string, boolean | string>;
  requester_signature: string;
  supervisor_signature: string;
  hse_signature: string;
  status: 'submitted' | 'approved' | 'rejected';
  created_at: string;
  updated_at: string;
}
