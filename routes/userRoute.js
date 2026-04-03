const uController = require('../controllers/userController')
const express = require('express')
const router = express.Router()
router.post('/register', uController.registerUser)
router.post('/login', uController.loginUser)
router.get('/alluser', uController.getAllUsers)
module.exports = router
