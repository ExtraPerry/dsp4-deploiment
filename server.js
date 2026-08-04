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
    loadAvg: os.loadavg()
  });
});

// ROUTE INEXISTANTE : Capture les requêtes 404
app.use((req, res, next) => {
  res.status(404).json({ error: "Ressource introuvable" });
});

// GESTIONNAIRE D'ERREURS GLOBAL (Répond à l'exigence de l'étape 4)
app.use((err, req, res, next) => {
  const isProduction = process.env.NODE_ENV === 'production';
  
  res.status(err.status || 500).json({
    error: isProduction ? "Une erreur interne est survenue." : err.message,
    // La stack trace (les détails) n'est envoyée au client que si on N'EST PAS en production
    stack: isProduction ? undefined : err.stack
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Metrics server running on port ${port} in ${process.env.NODE_ENV || 'development'} mode`));