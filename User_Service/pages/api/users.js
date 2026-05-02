let users = [
  { id: 1, name: "Aulia" },
  { id: 2, name: "Budi" }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(users);
  }

  if (req.method === "POST") {
    const newUser = {
      id: users.length + 1,
      name: req.body.name
    };

    users.push(newUser);
    return res.status(201).json(newUser);
  }

  res.status(405).json({ message: "Method not allowed" });
}