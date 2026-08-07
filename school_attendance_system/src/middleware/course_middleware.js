export const validateIdParam = (req, res, next) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'A valid numeric id is required' })
  }

  next()
}

export const validateCoursePayload = (req, res, next) => {
  const { courseName, courseCode, creditHour } = req.body

  if (!courseName || !courseCode || !creditHour) {
    return res.status(400).json({
      message: 'courseName, courseCode, and creditHour are required',
    })
  }

  next()
}
