# Catálogo MoviLar

Aplicação React para cadastrar, listar, editar, pesquisar e excluir equipamentos médicos para aluguel, como cadeiras de rodas, muletas e andadores.

## Tecnologias

- React e Vite
- JavaScript e CSS
- Fetch API
- Vitest e React Testing Library

## API utilizada

Base URL: `http://localhost:3000/api/v1`

Recurso: `/equipamentos`

Campos: `_id` (ObjectId do MongoDB), `nome`, `categoria` e `preco`. A listagem da API vem no formato `{ data, meta }`; as operações de cadastro, edição e exclusão atualizam a lista pelo estado do React, sem buscar a lista novamente.

O `fetch` é centralizado em `src/api.js`. Inicie o backend antes de usar o frontend. As instruções de configuração do MongoDB Atlas e o contrato completo estão no README da API.

## Como executar

Em um terminal, na pasta `backend`:

```sh
npm install
npm start
```

Em outro terminal, na pasta `frontend`:

```sh
npm install
npm run dev
```

O Vite disponibiliza o frontend em `http://localhost:5173`.

## Testes

Para executar os testes com Vitest:

```sh
npm test -- --run
```

Os testes cobrem as funções puras de validação e busca local e componentes da interface.

## MongoDB: documento e coleção

Uma coleção é um grupo de documentos; cada documento guarda os campos de um equipamento. O MongoDB usa `_id` como identificador, normalmente um ObjectId de 24 caracteres hexadecimais. Esse ID é diferente do ID numérico usado pelo JSONPlaceholder e é o valor enviado nas URLs de edição e exclusão.
