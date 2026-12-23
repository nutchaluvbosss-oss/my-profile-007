const SUPABASE_URL = 'https://aezdsicukyeabbuosabn.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_AgHvmSUVfV9L2g7CNejW7A_vkkVGq5l';

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);