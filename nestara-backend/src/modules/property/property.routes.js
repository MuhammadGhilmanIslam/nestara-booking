const router = require('express').Router()
const propertyController = require('./property.controller')

router.get('/', propertyController.getProperties)
router.get('/:slug', propertyController.getPropertyBySlug)

module.exports = router
