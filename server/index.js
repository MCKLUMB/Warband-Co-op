const express = require('express');
const playersRouter = require('./routes/players');
const battlesRouter = require('./routes/battles');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Healthcheck simples para testar se o WSE2 consegue alcançar a bridge
app.get('/health', (req, res) => {
  console.log('[PING RECEBIDO DO WARBAND]', new Date().toISOString());
  res.json({ ok: true, status: 'online' });
});

app.use('/api/players', playersRouter);
app.use('/api/battles', battlesRouter);

app.listen(PORT, () => {
  console.log(`Bridge do Warband Co-op rodando em http://localhost:${PORT}`);
});
