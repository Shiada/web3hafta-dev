import express from 'express';
import Post from '../models/Post.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/posts
// @access  Public
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.category) {
            filter.category = req.query.category;
        }

        // Only fetch published posts for public, unless admin is requesting
        if (req.query.status) {
            filter.status = req.query.status;
        } else {
            filter.status = 'published';
        }

        const posts = await Post.find(filter)
            .populate('author', 'username profilePicture')
            .populate('category', 'name slug')
            .sort('-createdAt');

        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/posts
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { title, content, coverImage, category } = req.body;

        const post = new Post({
            title,
            content,
            coverImage,
            category: category || null,
            author: req.user._id,
            status: 'published' // by default
        });

        const createdPost = await post.save();
        res.status(201).json(createdPost);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/posts/by-slug/:slug
// @access  Public
router.get('/by-slug/:slug', async (req, res) => {
    try {
        const post = await Post.findOne({ slug: req.params.slug })
            .populate('author', 'username profilePicture')
            .populate('category', 'name slug');

        if (post) {
            res.json(post);
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/posts/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        const { title, content, coverImage, category } = req.body;
        const post = await Post.findById(req.params.id);

        if (post) {
            // Check author or admin
            if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
                return res.status(403).json({ message: 'User not authorized to edit this post' });
            }

            post.title = title || post.title;
            post.content = content || post.content;
            post.coverImage = coverImage || post.coverImage;
            if (category !== undefined) post.category = category;

            const updatedPost = await post.save();
            res.json(updatedPost);
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/posts/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (post) {
            if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
                return res.status(403).json({ message: 'User not authorized to delete this post' });
            }

            await post.deleteOne();
            res.json({ message: 'Post removed' });
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/posts/:id/like
// @access  Private
router.put('/:id/like', protect, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (post) {
            const alreadyLiked = post.likes.includes(req.user._id);

            if (alreadyLiked) {
                post.likes = post.likes.filter(id => id.toString() !== req.user._id.toString());
            } else {
                post.likes.push(req.user._id);
            }

            await post.save();
            res.json({ likes: post.likes });
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/posts/:id/status
// @access  Private/Admin
router.put('/:id/status', protect, admin, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (post) {
            post.status = req.body.status || post.status; // 'published' or 'suspended'
            const updatedPost = await post.save();
            res.json({ message: `Post status updated to ${updatedPost.status}`, status: updatedPost.status });
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
