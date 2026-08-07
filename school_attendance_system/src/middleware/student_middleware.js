export const validateIdParam = (req, res, next) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'A valid numeric id is required' })
  }

  next()
}

export const validateStudentPayload = (req, res, next) => {
  const { fullName, email, rollNumber, semester, section } = req.body

  if (!fullName || !email || !rollNumber || !semester || !section) {
    return res.status(400).json({
      message: 'fullName, email, rollNumber, semester, and section are required',
    })
  }

  next()
}
