export default function errorHandler(err, req, res, next) {
  console.error(err.stack)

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
}