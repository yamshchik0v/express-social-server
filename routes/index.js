const express = require('express')
const router = express.Router()
const multer = require('multer')
const { UserController, PostController, CommentController, LikeController, FollowController, SettingsController } = require('../controllers')
const authenticateToken = require('../middleware/auth')
const uploadsDestination = 'uploads'

const storage = multer.diskStorage({
  destination: uploadsDestination,
  filename: (req, file, cb) => {
    cb(null, file.originalname)
  },
})

const upload = multer({ storage: storage })
// UserController
router.post('/register', UserController.register)
router.post('/login', UserController.login)
router.get('/current', authenticateToken, UserController.current)
router.get('/users/:id', authenticateToken, UserController.getUserById)
router.get('/users', authenticateToken, UserController.getAllUsers)
router.put('/users/:id', authenticateToken, UserController.updateUser)

// PostController
router.post('/posts', authenticateToken, PostController.createPost)
router.get('/posts', authenticateToken, PostController.getAllPosts)
router.get('/posts/:id', authenticateToken, PostController.getPostById)
router.delete('/posts/:id', authenticateToken, PostController.deletePost)

// CommentController
router.post('/comments', authenticateToken, CommentController.createComment)
router.delete('/comments/:id', authenticateToken, CommentController.deleteComment)

//LikeController
router.post('/likes', authenticateToken, LikeController.likePost)
router.delete('/likes/:id', authenticateToken, LikeController.likeDelete)

//FollowController
router.post('/follow', authenticateToken, FollowController.followUser)
router.delete('/unfollow/:id', authenticateToken, FollowController.unfollowUser)

//SettingsController
router.get('/settings', authenticateToken, SettingsController.getUserSettings)
router.patch('/settings', authenticateToken, SettingsController.updateUserSettings)

module.exports = router
