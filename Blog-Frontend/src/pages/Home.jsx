import React from 'react'
import { PostList } from '../components/PostList'
import { Link } from "react-router-dom"

export const Home = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-white p-8">

            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-center mb-10">

                    <h1 className="text-5xl font-bold text-cyan-400">
                        Blog Dashboard
                    </h1>

                    <Link
                        to="/create"
                        className="bg-cyan-500 px-5 py-3 rounded-lg hover:bg-cyan-600 transition"
                    >
                        + Create Post
                    </Link>

                </div>

                <PostList />

            </div>

        </div>
    )
}