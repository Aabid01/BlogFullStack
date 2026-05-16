import React from 'react'
import { getPost, updatePost } from '../services/api';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';


export const EditPost = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState({
        title: "",
        content: "",
        author: ""
    });
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadPost = async () => {
            try {
                setLoading(true);
                const res = await getPost(id);
                setPost(res.data);
            } catch {
                setError("Failed to load post")
            } finally {
                setLoading(false);
            }
        }
        loadPost();
    }, [id])

    const handleChange = (e) => {
        setPost({
            ...post,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!post.title.trim() || !post.content.trim() || !post.author.trim()) {
            setError("All fields are required!");
            return
        }
        try {
            setSubmitting(true);
            await updatePost(id, post);
            navigate("/");
        } catch {
            setError("Failed to update post.");
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) return <p>Loading Post...</p>

    return (

        <div className="min-h-screen bg-slate-950 flex justify-center items-center">

            <form
                onSubmit={handleSubmit}
                className="bg-slate-900 p-10 rounded-xl w-full max-w-lg"
            >

                <h2 className="text-3xl text-cyan-400 mb-6">

                    Edit Post

                </h2>


                <input
                    name="title"
                    value={post.title}
                    onChange={handleChange}
                    className="w-full p-4 mb-4 bg-slate-800 rounded"
                />


                <textarea
                    name="content"
                    value={post.content}
                    onChange={handleChange}
                    className="w-full p-4 mb-4 bg-slate-800 rounded"
                />


                <input
                    name="author"
                    value={post.author}
                    onChange={handleChange}
                    className="w-full p-4 mb-4 bg-slate-800 rounded"
                />



                <div className="flex gap-4">

                    <button
                        className="bg-cyan-500 px-6 py-3 rounded"
                    >

                        Update

                    </button>


                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="bg-red-600 px-6 py-3 rounded"
                    >

                        Cancel

                    </button>

                </div>

            </form>

        </div>

    )
}
