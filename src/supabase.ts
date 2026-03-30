import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://oahqjtviyqnqktgsvsza.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9haHFqdHZpeXFucWt0Z3N2c3phIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4MDk5MTUsImV4cCI6MjA5MDM4NTkxNX0.ABOrsqS8TpU9YyZRQrOLA6zRwW5NOmHCfWXs9lZr-5E";

export const supabase = createClient(supabaseUrl, supabaseKey);