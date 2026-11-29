import { createClient } from '@supabase/supabase-js';
import type { GeorgianEvent } from './types';

// The anon key is public by design: Row Level Security only allows reading events.
// Override with VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY if needed.
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ?? 'https://yxaowfjktrfwoefofnht.supabase.co';
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4YW93ZmprdHJmd29lZm9mbmh0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5Nzk1NTMsImV4cCI6MjExMTU1NTU1M30.ZHZJkF-b-d2GbkoyJAgrvvC3R90g7GTciD6Wi5dDTG8';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/** Upcoming events, soonest first. */
export async function fetchUpcomingEvents(): Promise<GeorgianEvent[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .gte('start', new Date().toISOString())
    .order('start', { ascending: true });
  if (error) throw error;
  return data as GeorgianEvent[];
}
