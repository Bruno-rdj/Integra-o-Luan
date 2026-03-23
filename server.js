const express = require('express');
const app = express();

app.use(express.json());

app.post('/webhook/payment', (req, res) => {
  const { event } = req.body;
  console.log(`Evento recebido: ${event}`);
  res.status(200).json({ received: true });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
