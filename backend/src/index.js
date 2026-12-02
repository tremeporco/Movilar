// src/index.js
// Só monta o app: middlewares globais, routers e middleware de erro.
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import equipamentosRouter from './routes/equipamentos.routes.js'
import logger from './middlewares/logger.js'

const app = express()

app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json()) // traduz o corpo JSON da requisição
app.use(logger)
app.use('/api/v1/equipamentos', equipamentosRouter) // tudo que começa com /api/v1/equipamentos vai para o router de equipamentos

// Middleware global de erro: o "plano B" de qualquer next(err)
// Middleware global de erro: o "plano B" de qualquer next(err)
app.use((err, req, res, next) => {
  const status = err.status ?? 500

  const tipos = {
    400: 'VALIDATION_ERROR',    404: 'NOT_FOUND',   409: 'CONFLICT', 500: 'INTERNAL_ERROR'
  }

  res.status(status).json({
    type: err.type ?? tipos[status] ?? 'ERROR',
    message: status === 500 ? 'Erro interno do servidor' : err.message,
    ...(err.details && { details: err.details })
  })
})


app.use('/api/v1/equipamentos', equipamentosRouter)

app.get('/recuperacao', (req, res) => {
  res.json({ programar: 'mudou minha vida' })
})

// Middleware global de erro: o "plano B" de qualquer next(err)
app.use((err, req, res, next) => {
  const status = err.status ?? 500

  const tipos = {
    400: 'VALIDATION_ERROR',
    404: 'NOT_FOUND',
    409: 'CONFLICT',
    500: 'INTERNAL_ERROR'
  }

  res.status(status).json({
    type: err.type ?? tipos[status] ?? 'ERROR',
    message: status === 500 ? 'Erro interno do servidor' : err.message,
    ...(err.details && { details: err.details })
  })
})

app.use((req, res) => {
  res.status(404).json({
    type: 'NOT_FOUND',
    message: 'Rota não encontrada'
  })
})

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000')
})

