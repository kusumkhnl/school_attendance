import prisma from '../db/prisma.js'

export const getCourses = async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
      orderBy: { createdAt: 'desc' },
    })
    res.status(200).json(courses)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch courses', error: error.message })
  }
}

export const createCourse = async (req, res) => {
  try {
    const course = await prisma.course.create({
      data: {
        courseName: req.body.courseName,
        courseCode: req.body.courseCode,
        creditHour: Number(req.body.creditHour),
      },
    })
    res.status(201).json(course)
  } catch (error) {
    res.status(400).json({ message: 'Failed to create course', error: error.message })
  }
}

export const getCourseById = async (req, res) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: Number(req.params.id) },
    })

    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    res.status(200).json(course)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch course', error: error.message })
  }
}

export const updateCourse = async (req, res) => {
  try {
    const course = await prisma.course.update({
      where: { id: Number(req.params.id) },
      data: {
        courseName: req.body.courseName,
        courseCode: req.body.courseCode,
        creditHour: Number(req.body.creditHour),
      },
    })
    res.status(200).json(course)
  } catch (error) {
    res.status(400).json({ message: 'Failed to update course', error: error.message })
  }
}

export const deleteCourse = async (req, res) => {
  try {
    await prisma.course.delete({
      where: { id: Number(req.params.id) },
    })
    res.status(204).send()
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete course', error: error.message })
  }
}
