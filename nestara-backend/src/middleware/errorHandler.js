exports.errorHandler = (err, req, res, next) => {
  console.error(err)
  
  if (err.code === 'P2025') {
    return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Data tidak ditemukan' } })
  }
  if (err.code === 'P2002') {
    return res.status(409).json({ success: false, error: { code: 'DUPLICATE', message: 'Data sudah ada' } })
  }
  
  const statusCode = err.statusCode || 500
  const message = err.message || 'Terjadi kesalahan internal'
  res.status(statusCode).json({ success: false, error: { code: 'INTERNAL_ERROR', message } })
}
