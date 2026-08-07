import { Router } from 'express'
import {
  createStudent,
  deleteStudent,
  getStudentById,
  getStudents,
  updateStudent,
} from '../handler/student_handler.js'
import { validateIdParam, validateStudentPayload } from '../middleware/student_middleware.js'

const studentRoute = Router()

studentRoute.get('/', getStudents)
studentRoute.post('/', validateStudentPayload, createStudent)
studentRoute.get('/:id', validateIdParam, getStudentById)
studentRoute.put('/:id', validateIdParam, validateStudentPayload, updateStudent)
studentRoute.delete('/:id', validateIdParam, deleteStudent)

export default studentRoute
