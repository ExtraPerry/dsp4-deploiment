const express = require('express');
const os = require('os');
const app = express();

app.get('/health', (req, res) => {
  const freeMem = os.freemem() / (1024 * 1024);
  const totalMem = os.totalmem() / (1024 * 1024);

  res.json({
    status: 'UP',
    uptime: `${Math.floor(process.uptime())}s`,
    memory: {
      freeMB: Math.round(freeMem),
      totalMB: Math.round(totalMem),
      usedPercentage: Math.round(((totalMem - freeMem) / totalMem) * 100)
    },
    cpus: os.cpus().length,
    loadAvg: os.loadavg() // [1min, 5min, 15min]
  });
});

app.listen(3000, () => console.log('Metrics server running on port 3000'));
