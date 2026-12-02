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

`preco` deve ser um número maior que zero. O CORS está configurado para `http://localhost:5173`.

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

Um documento armazenado na coleção `equipamentos` tem este formato. O `_id` é gerado como ObjectId pelo MongoDB/Prisma:

```json
{
  "_id": "674a1b2c3d4e5f60718293a4",
  "nome": "Cadeira de rodas manual",
  "categoria": "Mobilidade",
  "preco": 25,
  "createdAt": "2026-12-02T12:00:00.000Z",
  "deletedAt": null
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

O frontend usa `http://localhost:3000/api/v1` como base URL e consome `/equipamentos`. Cada item contém `_id`, `nome`, `categoria` e `preco`; a listagem retorna `{ data, meta }`. O navegador do frontend roda em `http://localhost:5173`, origem permitida pelo CORS.
