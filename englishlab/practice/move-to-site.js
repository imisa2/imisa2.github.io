const practiceSite = new URL("https://englishlab.sociologyuniversity.com/practice/");

async function openPracticeSite() {
  try {
    const response = await fetch(practiceSite, {
      method: "HEAD",
      credentials: "omit",
      cache: "no-store",
      signal: AbortSignal.timeout(4000)
    });
    if (response.ok) {
      practiceSite.hash = location.hash;
      location.replace(practiceSite.href);
    }
  } catch {
    // Keep the existing practice library available if the new host cannot be reached.
  }
}

openPracticeSite();
