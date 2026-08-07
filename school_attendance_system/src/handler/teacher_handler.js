import prisma from '../db/prisma.js'

export const getTeachers = async (req, res) => {
  try {
    const teachers = await prisma.teacher.findMany({
      orderBy: { createdAt: 'desc' },
    })
    res.status(200).json(teachers)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch teachers', error: error.message })
  }
}

export const createTeacher = async (req, res) => {
  try {
    const teacher = await prisma.teacher.create({
      data: {
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone ?? null,
        department: req.body.department,
      },
    })
    res.status(201).json(teacher)
  } catch (error) {
    res.status(400).json({ message: 'Failed to create teacher', error: error.message })
  }
}

export const getTeacherById = async (req, res) => {
  try {
    const teacher = await prisma.teacher.findUnique({
      where: { id: Number(req.params.id) },
    })

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' })
    }

    res.status(200).json(teacher)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch teacher', error: error.message })
  }
}

export const updateTeacher = async (req, res) => {
  try {
    const teacher = await prisma.teacher.update({
      where: { id: Number(req.params.id) },
      data: {
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone ?? null,
        department: req.body.department,
      },
    })
    res.status(200).json(teacher)
  } catch (error) {
    res.status(400).json({ message: 'Failed to update teacher', error: error.message })
  }
}

export const deleteTeacher = async (req, res) => {
  try {
    await prisma.teacher.delete({
      where: { id: Number(req.params.id) },
    })
    res.status(204).send()
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete teacher', error: error.message })
  }
}
