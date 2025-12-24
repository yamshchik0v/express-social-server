const { prisma } = require('../prisma/prisma-client')

const FollowController = {
  followUser: async (req, res) => {
    const { followingId } = req.body
    console.log(followingId)
    const userId = req.user.userId

    if (followingId === userId) {
      return res.status(500).json({ error: 'Can not follow yourself' })
    }
    try {
      const existingFollow = await prisma.follows.findFirst({
        where: {
          AND: [{ followerId: userId }, { followingId }],
        },
      })
      if (existingFollow) {
        return res.status(400).json({error: 'Following already exists'})
      }
      await prisma.follows.create({
        data: {
          follower: { connect: { id: userId } },
          following: { connect: { id: followingId } },
        },
      })
      res.status(201).json({ message: 'Following successful' })
    } catch (error) {
        console.error('Error while following', error)
        res.status(500).json({ error: 'Internal server error'})
    }
  },
  unfollowUser: async (req, res) => {
    const { id: followingId } = req.params
    const userId = req.body.userId
    
    if (!followingId) {
        return res.status(400).json({error: 'Please enter followingId'})
    }
    try {
        const existingFollow = await prisma.follows.findFirst({where: {
            AND: [{ followerId: userId }, { followingId }],
          }})
          if (!existingFollow) {
            return res.status(404).json({error: 'Follow does not exist'})
          }
          await prisma.follows.delete({where: {
            id: existingFollow.id
          }})
      res.status(201).json({ message: 'Unfollowing successful' })

    } catch (error) {
        console.error('Error while unfollowing', error)
        res.status(500).json({ error: 'Internal server error'})
    }
  },
}

module.exports = FollowController
