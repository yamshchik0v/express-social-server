const { prisma } = require('../prisma/prisma-client')
const bcrypt = require('bcryptjs')
const jdenticon = require('jdenticon')
const path = require('path')
const fs = require('fs')
const jwt = require('jsonwebtoken')

const userPublicFields = {
  id: true,
  name: true,
  avatarUrl: true,
  bio: true,
  location: true,
  posts: true,
  likes: true,
  followers: true,
  following: true
}

const UserController = {
  register: async (req, res) => {
    const { email, password, name } = req.body
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'All fields are required' })
    }
    try {
      const existingUser = await prisma.user.findUnique({ where: { email } })
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists' })
      }
      const hashedPassword = await bcrypt.hash(password, 10)
      const pngIcon = jdenticon.toPng(`${name}_${Date.now()}`, 200)
      const avatarName = `${name}_${Date.now()}.png`
      const avatarPath = path.join(__dirname, '/../uploads', avatarName)
      fs.writeFileSync(avatarPath, pngIcon)

      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          name,
          avatarUrl: `/uploads/${avatarName}`,
        },
      })

      res.json(user)
    } catch (error) {
      console.error('Error on registration', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  },
  login: async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'All fields are required' })
    }
    try {
      const user = await prisma.user.findUnique({ where: { email } })
      if (!user) {
        return res.status(400).json({
          error:
            'User not found. Verify that your email address or password is correct',
        })
      }
      const isPassValid = await bcrypt.compare(password, user.password)
      if (!isPassValid) {
        return res.status(400).json({
          error:
            'User not found. Verify that your email address or password is correct',
        })
      }
      const token = jwt.sign({ userId: user.id }, process.env.SECRET_KEY)
      res.json({ token })
    } catch (error) {
      console.error('Error on login', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  },
  current: async (req, res) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user.userId },
        include: {
          followers: {
            include: { follower: true },
          },
          following: {
            include: { following: true }
          },
          settings: {
            select: {
              theme: true,
              language: true,
              isPrivate: true,
            }
          }
        },
      })
      if (!user) {
        return res.status(400).json({ error: 'User not found' })
      }
      res.json(user)
    } catch (error) {
      console.error('Current request error', error);
      res.status(500).json({ error: 'Internal server error' })
    }
  },
  getUserById: async (req, res) => {
    const { id } = req.params
    const userId = req.user.userId

    try {
      const user = await prisma.user.findUnique({
        where: { id },
        select: userPublicFields,
      })
      if (!user) {
        return res.status(404).json({ error: 'User not found' })
      }
      const findFollowing = await prisma.follows.findFirst({
        where: {
          AND: [{ followerId: userId }, { followingId: id }],
        },
      })
      res.json({ ...user, isFollowing: Boolean(findFollowing) })
    } catch (error) {
      console.error('Get user by id error', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  },
  getAllUsers: async (req, res) => {
    try {
      const { userId } = req.user
      const users = await prisma.user.findMany(
        {
          where: {
            NOT: {
              id: userId
            }
          },
          orderBy: {
            createdAt: 'desc'
          },
          select: userPublicFields

        }
      )

      if (!users || users.length === 0) {
        return res.status(400).json({ error: 'No users' })
      }
      res.json(users)
    } catch (error) {
      console.error('Get all users error', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  },
  updateUser: async (req, res) => {
    const { id } = req.params
    const { email, name, dateOfBirth, bio, location } = req.body

    let filePath

    if (req.file && req.file.path) {
      filePath = req.file.path
    }

    if (id !== req.user.userId) {
      return res.status(403).json({ error: 'No access' })
    }
    try {
      if (email) {
        const existingUser = await prisma.user.findFirst({ where: { email } })
        if (existingUser && existingUser.id !== id) {
          return res.status(400).json({ error: 'Email already used' })
        }
      }
      const user = await prisma.user.update({
        where: { id },
        data: {
          email: email || undefined,
          name: name || undefined,
          avatarUrl: filePath ? `/${filePath}` : undefined,
          dateOfBirth: dateOfBirth || undefined,
          bio: bio || undefined,
          location: location || undefined,
        },
      })
      res.json(user)
    } catch (error) {
      console.error('Error while updating', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  },
}

module.exports = UserController
