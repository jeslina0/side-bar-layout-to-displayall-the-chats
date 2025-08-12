export async function chatWithGoogleAI(message) {
  const res = await fetch("http://localhost:3001/google-ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });

  const data = await res.json();
  return data.reply;
}
