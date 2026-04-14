import {Post} from "../models/post.model.js";

// Create a post
const createPost = async (req, res) => {
    try {
        const {name, description, age} = req.body;

        if(!name || !description || !age){
            return res.status(400).json({
                message: "All Fields Required"
            })
        }

        const post = await Post.create({name, description, age});
        res.status(200).json({
            message: "Post created Successfully!",post
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error", error
        })
    }
}

const getPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error", error
        });
    } 
}

const updatePost = async (req, res) =>{
    try {

        //basic validation to check if the body is empty

        //Object.keys functionality
        // {name:x, description:y, age:z} -> [name, description, age]
        if(Object.keys(req.body).length === 0) return res.status(400).json({
            message:"No data provided"
        });

        const post = await Post.findByIdAndUpdate(req.params.id, req.body, {new: true});

        if(!post) return res.status(400).json({
            message: "Post not found"
        });

        res.status(200).json({
            message: "Post updated Successfully!"
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error", error
        });
    }
}

const deletePost = async (req, res) =>{
    try {
        const deleted = await Post.findByIdAndDelete(req.params.id);
        if(!deleted) return res.status(404).json({
            message: "Post Not Found"
        });
        return res.status(200).json({
            message: "Post deleted!"
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error", error
        });
    }
}

export{
    createPost,
    getPosts,
    updatePost,
    deletePost
};