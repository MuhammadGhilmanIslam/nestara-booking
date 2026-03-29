const router = require('express').Router()
const { authenticate } = require('../../middleware/auth')
const reviewController = require('./review.controller')

router.post('/', authenticate, reviewController.createReview)
router.put('/:id', authenticate, reviewController.updateReview)
router.delete('/:id', authenticate, reviewController.deleteReview)

module.exports = router
