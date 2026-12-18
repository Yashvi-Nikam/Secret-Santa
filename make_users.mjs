// Creates one Supabase user per colleague (same password) and adds them to allowed_emails.
// Run on YOUR computer, once:   node make_users.mjs        (needs Node 18 or newer)
// NEVER put the service_role key in index.html or upload this file with the key filled in.

const SUPABASE_URL = "https://urnsjzahiblaefiffosf.supabase.co";
const SERVICE_ROLE_KEY = "";   // the SECRET key (sb_secret_...) or the legacy service_role key. NOT the publishable key.
const PASSWORD = "Password@123";                      // the one shared password (at least 6 characters)
const NAMES = [
  "Yash Meshram",
  "Hemant Shriram Yais",
  "Mansi Singanjude",
  "Rahul Ingle",
  "Abhishek Mankar",
  "Adarsh Dongre",
  "Rahul Suryawanshi",
  "Yashvi Nikam",
  "Pranjali Thakare",
  "Tejas Jaulkar",
  "Hitoshi Manvatkar",
  "Tanvi Sirsat",
  "Prachi Patil",
  "Vaishali Shekhawat",
  "Shivraj Pannase",
  "Manjiri Chavan",
  "Namrata Chikhalkar",
  "Ganesh Jangam",
  "Kirti Sonwane",
  "Yash Sorate",
  "Rajakumar Vanipenta",
  "Rushikesh Laddha"
];             // put all 25 first names here, each different

const slug = n => n.toLowerCase().trim().replace(/[^a-z0-9]+/g, ".").replace(/^\.+|\.+$/g, "");
// New-style secret keys (sb_secret_...) go in "apikey" only; old-style JWT keys (eyJ...) also need "Authorization".
const headers = { apikey: SERVICE_ROLE_KEY, "Content-Type": "application/json" };
if (SERVICE_ROLE_KEY.startsWith("eyJ")) headers.Authorization = "Bearer " + SERVICE_ROLE_KEY;

const emails = NAMES.map(n => slug(n) + "@example.com");
if (new Set(emails).size !== emails.length) { console.error("Two names turn into the same login. Make them different."); process.exit(1); }

for (const email of emails) {
  const r = await fetch(SUPABASE_URL + "/auth/v1/admin/users", {
    method: "POST", headers, body: JSON.stringify({ email, password: PASSWORD, email_confirm: true })
  });
  console.log(r.ok ? "created " : "skipped (" + r.status + ") ", email);
}

const r = await fetch(SUPABASE_URL + "/rest/v1/allowed_emails", {
  method: "POST", headers: { ...headers, Prefer: "resolution=ignore-duplicates" },
  body: JSON.stringify(emails.map(email => ({ email })))
});
console.log(r.ok ? "allowed_emails updated" : "allowed_emails failed: " + await r.text());

