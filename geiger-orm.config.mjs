// Migration config for @geiger/orm: Geiger HOA's tables and ledger live in the "hoa" schema of the suite Supabase project.
const config = {
  schema: "hoa",
  url: process.env.STRING_URI,
};

export default config;
