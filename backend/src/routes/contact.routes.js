const { Router } = require('express')
const { handleContact } = require('../controllers/contact.controller')
const { body, validation } = require('../middleware/validation.middleware')
const { contactLimiter } = require('../middleware/rateLimit.middleware')

const router = Router()

router.use(body)
router.use(contactLimiter)
router.post('/', validation, handleContact)

module.exports = router
