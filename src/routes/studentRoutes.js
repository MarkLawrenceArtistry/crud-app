const express = require('express')
const router = express.Router()

const studentController = require('../controllers/studentController')

router.post('/', studentController.createStudent)
router.get('/', studentController.getAllStudent)
router.get('/:id', studentController.getStudent)
router.delete('/:id', studentController.deleteStudent)
router.put('/:id', studentController.updateStudent)

module.exports = router