// Reads the open days once a day so Supabase doesn't pause the database.
const page = require('fs').readFileSync('booking.html', 'utf8');
const url = page.match(/https:\/\/[a-z0-9]+\.supabase\.co/)[0];
const key = page.match(/eyJ[\w-]+\.[\w-]+\.[\w-]+/)[0];

(async () => {
  for (let i = 0; i < 5; i++) {
    const res = await fetch(`${url}/rest/v1/availability?select=id,date`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!res.ok) throw new Error(`Database did not answer: ${res.status}`);
    await res.json();
  }
  console.log('Database is awake', new Date().toISOString());
})().catch((e) => { console.error(e.message); process.exit(1); });
