export const validateIdParam = (req, res, next) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'A valid numeric id is required' })
  }

  next()
}

export const validateTeacherPayload = (req, res, next) => {
  const { fullName, email, department } = req.body

  if (!fullName || !email || !department) {
    return res.status(400).json({
      message: 'fullName, email, and department are required',
    })
  }

  next()
}
