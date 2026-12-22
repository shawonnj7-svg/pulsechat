const admin = require("firebase-admin");

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const bodyData = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const { token, title, body, type } = bodyData;
    if (!token) return res.status(400).json({ error: "Missing FCM token" });

    const response = await admin.messaging().send({
      token: token,
      data: {
        title: String(title || "PulseChat"),
        body: String(body || "নতুন নোটিফিকেশন"),
        type: String(type || "message")
      },
      webpush: {
        headers: { Urgency: "high" }
      },
      android: {
        priority: "high"
      }
    });

    return res.status(200).json({ success: true, id: response });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
