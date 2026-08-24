import postgres from "postgres";

// Lazy singleton: only opens a connection when a query actually runs, so
// `next build` never fails just because DATABASE_URL isn't set yet in
// this environment (it's set in Vercel's project env vars at deploy time).
let sql: postgres.Sql | null = null;

export function db(): postgres.Sql {
  if (!sql) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error(
        "DATABASE_URL is not set. Add a Postgres connection string " +
          "(Vercel Postgres, Neon, or Supabase all work) to your " +
          "environment variables -- see SETUP.md."
      );
    }
    sql = postgres(url, { ssl: "require" });
  }
  return sql;
}
