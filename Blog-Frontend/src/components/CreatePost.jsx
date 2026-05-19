import React, { useState } from 'react'
import { createPost } from '../services/api'
import { useNavigate } from 'react-router-dom'


export const CreatePost = () => {


    const navigate = useNavigate();


    const [post, setPost] = useState({

        title: "",
        content: "",
        author: ""

    })



    const handleChange = (e) => {

        setPost({

            ...post,

            [e.target.name]: e.target.value

        })

    }


    const handleSubmit = async (e) => {

        e.preventDefault();

        await createPost(post);

        navigate("/")

    }



    return (

        <div className="min-h-screen flex justify-center items-center bg-slate-950">

            <form
                onSubmit={handleSubmit}
                className="bg-slate-900 p-10 rounded-xl w-full max-w-lg"
            >

                <h2 className="text-3xl text-cyan-400 mb-8">

                    Create Post

                </h2>



                <input
                    name="title"
                    placeholder="Title"
                    onChange={handleChange}
                    className="w-full p-4 mb-5 bg-slate-800 rounded"
                />



                <textarea
                    name="content"
                    placeholder="Content"
                    onChange={handleChange}
                    className="w-full p-4 mb-5 bg-slate-800 rounded"
                />



                <input
                    name="author"
                    placeholder="Author"
                    onChange={handleChange}
                    className="w-full p-4 mb-5 bg-slate-800 rounded"
                />



                <button
                    className="bg-cyan-500 w-full py-3 rounded"
                >

                    Publish

                </button>

            </form>

        </div>

    )

}