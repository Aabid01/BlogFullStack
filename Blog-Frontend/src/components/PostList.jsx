import React, { useEffect, useState } from 'react'
import { deletePost, getPosts } from '../services/api';
import { Link } from "react-router-dom"

export const PostList = () => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadPosts = async () => {

        try {

            setLoading(true);

            const res = await getPosts();

            setPosts(res.data);

        } catch {

            setError("Failed to load posts")

        } finally {

            setLoading(false)
        }
    }


    useEffect(() => {

        loadPosts();

    }, [])


    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure, you want to delete this post ?")) return;
        await deletePost(id);

        setPosts(posts.filter(p => p.id !== id))
    }


    if (loading)
        return <h1>Loading...</h1>


    return (

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {

                posts.map(post => (

                    <div
                        key={post.id}
                        className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-cyan-400 transition shadow-lg"
                    >

                        <h2 className="text-2xl font-bold text-cyan-400 mb-3">

                            {post.title}

                        </h2>


                        <p className="text-gray-300 mb-4">

                            {post.content}

                        </p>


                        <p className="text-sm text-gray-400">

                            Author:
                            <span className="text-white">

                                {post.author}

                            </span>

                        </p>



                        <div className="flex gap-4 mt-5">

                            <Link
                                to={`/edit/${post.id}`}
                                className="bg-yellow-500 px-4 py-2 rounded"
                            >

                                Edit

                            </Link>



                            <button
                                onClick={() => handleDelete(post.id)}
                                className="bg-red-600 px-4 py-2 rounded"
                            >

                                Delete

                            </button>

                        </div>


                    </div>

                ))

            }

        </div>

    )
}