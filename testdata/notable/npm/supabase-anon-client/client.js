// First-party web client: public anon key only, no install hook.
import { createClient } from '@supabase/supabase-js';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiYyIsInJvbGUiOiJhbm9uIn0.sig';
export const supabase = createClient('https://abc.supabase.co', SUPABASE_ANON_KEY);
