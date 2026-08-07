import prisma from '../db/prisma.js'

export const getStudents = async (req, res) => {
  try {
    const students = await prisma.student.findMany()
    res.status(200).json({
     message: 'Students fetched successfully',
      data: students
    })
  } catch (error) { 
    res.status(500).json({ message: 'Failed to fetch students', error: error.message })
  }
}

export const createStudent = async (req, res) => {
  try {
    const student = await prisma.student.create({
      data: {
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone ?? null,
        rollNumber: req.body.rollNumber,
        semester: Number(req.body.semester),
        section: req.body.section,
      },
    })
    res.status(201).json({
      message: 'Student created successfully',
      data: student
    })
  } catch (error) {
    res.status(400).json({ message: 'Failed to create student', error: error.message })
  }
}

export const getStudentById = async (req, res) => {
  try {
    const student = await prisma.student.findUnique({
      where: { id: Number(req.params.id) },
    })

    if (!student) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.status(200).json(student)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch student', error: error.message })
  }
}

export const updateStudent = async (req, res) => {
  try {
    const student = await prisma.student.update({
      where: { id: Number(req.params.id) },
      data: {
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone ?? null,
        rollNumber: req.body.rollNumber,
        semester: Number(req.body.semester),
        section: req.body.section,
      },
    })
    res.status(200).json(student)
  } catch (error) {
    res.status(400).json({ message: 'Failed to update student', error: error.message })
  }
}

export const deleteStudent = async (req, res) => {
  try {
    await prisma.student.delete({
      where: { id: Number(req.params.id) },
    })
    res.status(204).send()
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete student', error: error.message })
  }
}
