import { Router } from 'express'
import {
  createAttendance,
  deleteAttendance,
  getAttendanceById,
  getAttendances,
  updateAttendance,
} from '../handler/attendance_handler.js'
import { validateAttendancePayload, validateIdParam } from '../middleware/attendance_middleware.js'

const attendanceRoute = Router()

attendanceRoute.get('/', getAttendances)
attendanceRoute.post('/', validateAttendancePayload, createAttendance)
attendanceRoute.get('/:id', validateIdParam, getAttendanceById)
attendanceRoute.put('/:id', validateIdParam, validateAttendancePayload, updateAttendance)
attendanceRoute.delete('/:id', validateIdParam, deleteAttendance)

export default attendanceRoute
