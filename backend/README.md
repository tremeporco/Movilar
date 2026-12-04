# MoviLar — API

API REST para listar e administrar equipamentos médicos para aluguel, como cadeiras de rodas, muletas e andadores.

## Tecnologias

- Node.js e Express
- Prisma ORM e MongoDB Atlas
- Zod

## Configuração e execução

Na pasta `backend`:

```powershell
npm install
Copy-Item .env.example .env
```

Edite `.env` e configure `DATABASE_URL` com a conexão do MongoDB Atlas. No Atlas, crie um usuário de banco e permita o IP da máquina que executará a API. Não publique a senha nem a string de conexão em um repositório público; forneça o acesso de correção ao professor por um canal privado.

```powershell
npx prisma db push
npx prisma generate
npm start
```

A API ficará disponível em `http://localhost:3000`. Para desenvolvimento, use `npm run dev`.

## Contrato da API

Base URL: `http://localhost:3000/api/v1`  
Recurso: `/equipamentos`

O corpo de criação e atualização completa é JSON:

```json
{
  "nome": "Cadeira de rodas manual",
  "categoria": "Mobilidade",
  "preco": 25
}
```

`preco` deve ser um número maior que zero. O CORS permite as origens `http://localhost:5173` e `http://127.0.0.1:5173`.

| Método | Rota | Corpo | Resposta de sucesso | Erros principais |
|---|---|---|---|---|
| GET | `/equipamentos?page=1&limit=10&sort=-nome&q=cadeira` | — | `200` · `{ data: [...], meta: { total, page, limit, totalPages } }` | `500` |
| GET | `/equipamentos/:id` | — | `200` · DTO do equipamento | `400`, `404` |
| POST | `/equipamentos` | Nome, categoria e preço | `201` · DTO criado | `400` |
| PUT | `/equipamentos/:id` | Nome, categoria e preço | `200` · DTO atualizado | `400`, `404` |
| DELETE | `/equipamentos/:id` | — | `204` · sem corpo | `400`, `404` |
| PATCH | `/equipamentos/:id` | Um ou mais campos | `200` · DTO atualizado | `400`, `404` |

`page` e `limit` controlam a paginação; `q` pesquisa por nome ou categoria; `sort` aceita `nome`, `categoria`, `preco` ou `createdAt`. Use `-` antes do campo para ordenar de forma decrescente. O limite máximo é 100 itens.

As respostas de erro usam o mesmo formato:

```json
{
  "type": "VALIDATION_ERROR",
  "message": "Dados inválidos",
  "details": {}
}
```

## Exemplo de documento MongoDB

Exemplo real retornado por `GET /api/v1/equipamentos?page=1&limit=1`:

```json
{
  "_id": "6b10c1c16288e99011b208b4",
  "nome": "Andador 3x3",
  "categoria": "Articulados",
  "preco": 14
}
```

Uma **coleção** agrupa documentos do mesmo tipo; um **documento** é um registro individual com campos. No SQL, os registros ficam em tabelas e normalmente usam IDs numéricos. O JSONPlaceholder também usa IDs numéricos; eles não são os IDs desta API. Aqui o identificador é um ObjectId de 24 caracteres hexadecimais. O DTO da API envia esse valor como `_id` e não expõe `deletedAt` nem `createdAt`.

O DELETE faz soft delete: marca `deletedAt`, e as consultas públicas não retornam equipamentos excluídos.

## Exemplos com curl

Listar equipamentos:

```sh
curl "http://localhost:3000/api/v1/equipamentos?page=1&limit=10"
```

Cadastrar um equipamento:

```sh
curl -X POST "http://localhost:3000/api/v1/equipamentos" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Cadeira de rodas manual","categoria":"Mobilidade","preco":25}'
```

## Seed

O seed cadastra 10 equipamentos de exemplo e pode ser executado com:

```sh
npm run seed
```

## Integração com o frontend PTAC4

O frontend usa `http://localhost:3000/api/v1` como base URL e consome `/equipamentos`. Cada item contém `_id`, `nome`, `categoria` e `preco`; a listagem retorna `{ data, meta }`. O CORS permite os endereços do frontend `http://localhost:5173` e `http://127.0.0.1:5173`.
