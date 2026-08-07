export const validateIdParam = (req, res, next) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'A valid numeric id is required' })
  }

  next()
}

export const validateAttendancePayload = (req, res, next) => {
  const { studentId, teacherId, courseId, attendanceDate, status } = req.body

  if (!studentId || !teacherId || !courseId || !attendanceDate || !status) {
    return res.status(400).json({
      message: 'studentId, teacherId, courseId, attendanceDate, and status are required',
    })
  }

  next()
}
