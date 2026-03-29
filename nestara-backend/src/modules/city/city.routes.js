const router = require('express').Router()
const cityController = require('./city.controller')

router.get('/', cityController.getCities)
router.get('/autocomplete', cityController.autocomplete)

module.exports = router
