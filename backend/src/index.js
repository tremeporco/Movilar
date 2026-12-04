// src/index.js
// Só monta o app: middlewares globais, routers e middleware de erro.
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import equipamentosRouter from './routes/v1/equipamentos.routes.js'
import logger from './middlewares/logger.js'
import errorHandler from './errorHandler.js'

const app = express()

app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173']
}))

app.use(express.json()) // traduz o corpo JSON da requisição
app.use(logger)
app.use('/api/v1/equipamentos', equipamentosRouter) // tudo que começa com /api/v1/equipamentos vai para o router de equipamentos

app.get('/recuperacao', (req, res) => {
  res.json({ programar: 'mudou minha vida' })
})

app.use(errorHandler)

app.use((req, res) => {
  res.status(404).json({
    type: 'NOT_FOUND',
    message: 'Rota não encontrada'
  })
})

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000')
})

