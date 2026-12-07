const SUPABASE_URL = "https://omjyuocrgavujqdccmqk.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_R2Ktg-j3EYItYfRenPbO4w_Qyl6MmOs";

window.wonaSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);