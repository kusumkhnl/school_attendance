import prisma from '../db/prisma.js'

export const getAttendances = async (req, res) => {
  try {
    const attendances = await prisma.attendance.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        student: true,
        teacher: true,
        course: true,
      },
    })
    res.status(200).json(attendances)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch attendances', error: error.message })
  }
}

export const createAttendance = async (req, res) => {
  try {
    const attendance = await prisma.attendance.create({
      data: {
        studentId: Number(req.body.studentId),
        teacherId: Number(req.body.teacherId),
        courseId: Number(req.body.courseId),
        attendanceDate: new Date(req.body.attendanceDate),
        status: req.body.status,
        remarks: req.body.remarks ?? null,
      },
      include: {
        student: true,
        teacher: true,
        course: true,
      },
    })
    res.status(201).json(attendance)
  } catch (error) {
    res.status(400).json({ message: 'Failed to create attendance', error: error.message })
  }
}

export const getAttendanceById = async (req, res) => {
  try {
    const attendance = await prisma.attendance.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        student: true,
        teacher: true,
        course: true,
      },
    })

    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' })
    }

    res.status(200).json(attendance)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch attendance', error: error.message })
  }
}

export const updateAttendance = async (req, res) => {
  try {
    const attendance = await prisma.attendance.update({
      where: { id: Number(req.params.id) },
      data: {
        studentId: Number(req.body.studentId),
        teacherId: Number(req.body.teacherId),
        courseId: Number(req.body.courseId),
        attendanceDate: req.body.attendanceDate ? new Date(req.body.attendanceDate) : undefined,
        status: req.body.status,
        remarks: req.body.remarks ?? null,
      },
      include: {
        student: true,
        teacher: true,
        course: true,
      },
    })
    res.status(200).json(attendance)
  } catch (error) {
    res.status(400).json({ message: 'Failed to update attendance', error: error.message })
  }
}

export const deleteAttendance = async (req, res) => {
  try {
    await prisma.attendance.delete({
      where: { id: Number(req.params.id) },
    })
    res.status(204).send()
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete attendance', error: error.message })
  }
}

