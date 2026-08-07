import { Router } from 'express'
import {
  createTeacher,
  deleteTeacher,
  getTeacherById,
  getTeachers,
  updateTeacher,
} from '../handler/teacher_handler.js'
import { validateIdParam, validateTeacherPayload } from '../middleware/teacher_middleware.js'

const teacherRoute = Router()

teacherRoute.get('/', getTeachers)
teacherRoute.post('/', validateTeacherPayload, createTeacher)
teacherRoute.get('/:id', validateIdParam, getTeacherById)
teacherRoute.put('/:id', validateIdParam, validateTeacherPayload, updateTeacher)
teacherRoute.delete('/:id', validateIdParam, deleteTeacher)

export default teacherRoute
