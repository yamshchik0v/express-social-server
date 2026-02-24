const { prisma } = require('../prisma/prisma-client')

const LikeController = {
  likePost: async (req, res) => {
    const { postId } = req.body
    const userId = req.user.userId

    if (!postId) {
      return res.status(400).json({ error: 'All fields are required' })
    }
    try {
      const likeExists = await prisma.like.findFirst({
        where: {
          postId,
          userId,
        },
      })
      if (likeExists) {
       return res.status(400).json({ error: 'Like already exists' })
      }
      const like = await prisma.like.create({ data: { postId, userId } })
      res.json(like)
    } catch (error) {
      console.error('Error while like post', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  },

  likeDelete: async (req, res) => {
    const { id: postId } = req.params
    const userId = req.user.userId

    if (!postId) {
      return res.status(400).json({ error: 'Post not found' })
    }

    try {
      const likeExists = await prisma.like.findFirst({
        where: {
            postId,
          userId,
        },
      })
      if (!likeExists) {
        return res.status(400).json({ error: 'Like not found' })
      }
      const like = await prisma.like.deleteMany({
        where: {
            postId,
          userId,
        },
      })
      res.json(like)
    } catch (error) {
        console.error('Error while deleting like', error);
        res.status(500).json({error: 'Internal server error'})
    }
  },
}
module.exports = LikeController
