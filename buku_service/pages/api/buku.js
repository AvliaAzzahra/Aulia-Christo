export default function handler(req, res) {
  res.status(200).json({
    data: ["Buku A", "Buku B"]
  });
}