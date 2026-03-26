import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://xpnnoepvvqhoirszyrdg.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhwbm5vZXB2dnFob2lyc3p5cmRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5NzE0MTQsImV4cCI6MjA4OTU0NzQxNH0.jJeM93mCWVxxudd1B_VL7HDNyJfhoH_tqpK9b0JHPdo";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
