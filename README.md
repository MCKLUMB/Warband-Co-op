# Warband Co-op Bridge

Bridge HTTP entre os scripts do Module System 1.171/WSE2 e clientes cooperativos. O servidor mantém jogadores e batalhas em memória e grava um snapshot local em `data/world_save.json` após alterações.

## Requisitos

- Node.js 18 ou superior
- Module System 1.171 com WSE2 (para integração no jogo)

## Executar

```sh
npm install
npm start
```

A bridge inicia na porta `3000` por padrão. Defina `PORT` para usar outra porta. O snapshot local é carregado na inicialização; o arquivo é ignorado pelo Git.

## API

- `GET /health` — estado do servidor
- `GET /api/players` — lista jogadores
- `PUT /api/players/:id` — cria/atualiza jogador; envie `status` como `EXPLORING` ou `IN_BATTLE`, além dos dados de posição/exército
- `GET /api/battles` — lista batalhas
- `POST /api/battles` — registra batalha; envie `id`, `mode` (`solo` ou `coop`) e `participants`
- `PATCH /api/battles/:id/result` — registra o resultado da batalha

Exemplo de atualização de jogador:

```json
{
  "status": "EXPLORING",
  "position": { "x": 120, "y": 85 },
  "army": []
}
```
