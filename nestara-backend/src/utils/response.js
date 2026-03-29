exports.success = (res, data, message = 'Berhasil', statusCode = 200) => {
  return res.status(statusCode).json({ success: true, data, message })
}

exports.paginated = (res, data, total, page, limit, message = 'Berhasil') => {
  return res.status(200).json({
    success: true, data, message,
    pagination: { page: +page, limit: +limit, total, total_pages: Math.ceil(total / limit) }
  })
}

exports.error = (res, message, statusCode = 400, code = null, details = null) => {
  const payload = { success: false, error: { code: code || 'ERROR', message } }
  if (details) payload.error.details = details
  return res.status(statusCode).json(payload)
}
