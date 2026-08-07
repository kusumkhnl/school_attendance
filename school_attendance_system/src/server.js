import express from 'express'
import 'dotenv/config'
import studentRoute from './routes/student_route.js'
import teacherRoute from './routes/teacher_route.js'
import courseRoute from './routes/course_route.js'
import attendanceRoute from './routes/attendance_route.js'

const server = express()
const PORT = process.env.PORT || 7777

server.use(express.json())

server.use('/students', studentRoute)
server.use('/teachers', teacherRoute)
server.use('/courses', courseRoute)
server.use('/attendances', attendanceRoute)

server.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

server.listen(PORT, () => {
  console.log(`server started at ${PORT}`)
})