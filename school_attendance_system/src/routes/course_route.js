import { Router } from 'express'
import {
  createCourse,
  deleteCourse,
  getCourseById,
  getCourses,
  updateCourse,
} from '../handler/course_handler.js'
import { validateCoursePayload, validateIdParam } from '../middleware/course_middleware.js'

const courseRoute = Router()

courseRoute.get('/', getCourses)
courseRoute.post('/', validateCoursePayload, createCourse)
courseRoute.get('/:id', validateIdParam, getCourseById)
courseRoute.put('/:id', validateIdParam, validateCoursePayload, updateCourse)
courseRoute.delete('/:id', validateIdParam, deleteCourse)

export default courseRoute
