# Integração - Webhook e Cron Job

TF do dia 23/03/2026

## Sobre o projeto

Projeto Node.js com Express que implementa uma rota de webhook para recebimento de pagamentos e um command executável via cron job.

## Estrutura

```
├── app/
│   └── Commands/
│       └── sync.js        
├── command.js             
├── server.js              
└── package.json
```

## Como rodar

Instalar dependências:
```bash
npm install
```

Iniciar o servidor:
```bash
node server.js
```

## Webhook

**POST** `/webhook/payment`

Payload esperado:
```json
{
  "event": "payment.approved"
}
```

Saída no console:
```
Evento recebido: payment.approved
```

## Commands

Executar o comando sync:
```bash
node command sync
```

Saída no console:
```
sync executado
```

## Cron Job

Regra configurada no Linux/WSL via `crontab -e`:

```
*/4 * 10-31 * 1-5 node /caminho/do/projeto/command.js sync
```

- A cada 4 minutos
- Apenas de segunda a sexta
- Do dia 10 até o final do mês
