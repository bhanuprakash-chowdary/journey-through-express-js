import express from 'express';
import { getPosts,getPost,createPost,updatePost,deletePost} from '../controllers/postController.js'

const router = express.Router();

// get all posts
router.get('/',getPosts)

//Get single post
router.get('/:id',getPost)

// create post
router.post('/',createPost)

//update post 

router.put("/:id",updatePost)

//Delete post
router.delete("/:id",deletePost)

export default router;