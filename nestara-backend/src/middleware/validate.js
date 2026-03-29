const { error } = require('../utils/response')

exports.validate = (schema) => async (req, res, next) => {
  try {
    const { body, query, params } = req
    const result = await schema.safeParseAsync({ body, query, params })
    if (!result.success) {
      const details = result.error.errors.map(e => ({
        field: e.path.join('.'), message: e.message
      }))
      return error(res, 'Data tidak valid', 400, 'VALIDATION_ERROR', details)
    }
    req.validated = result.data
    next()
  } catch (err) {
    next(err)
  }
}
