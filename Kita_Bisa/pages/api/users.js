export default async function handler(req, res) {
  try {
    const response = await fetch("http://user_service:3000/api/users");
    const data = await response.json();

    res.status(200).json({
      from: "kita_bisa",
      users: data
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
}