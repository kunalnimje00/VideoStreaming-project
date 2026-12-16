import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom'
import {useForm} from "react-hook-form"
import {useDispatch} from "react-redux"

import { login as loginAction} from "../../store/authslice"
import { Button,Input,Loader} from '../Common/index'
import { loginUser,getCurrentUser } from "../../api/userService";
import {Logo} from "../Logo"
import { response } from "express";


function Login(){
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {register, handleSubmit} = useForm()
    const [error, setError]=useState("")
    const [loading, setLoading] = useState(false);

    const loginHandler = async (data)=>{
        setError("")
        setLoading(true)
            try {
                const session = await loginUser(data);
                if(session){
                    const userData = await getCurrentUser();
                    if(userData) dispatch(loginAction({userData:response.data}));
                    navigate("/")
                }
            } catch (error) {
                setError(error.response?.data?.message || error.message || "Login failed");
            }
            finally{
                setLoading(false)
            }
    }
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12">
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
            <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-white p-8 shadow-2xl sm:p-10">
                <div className="mb-8 flex justify-center">
                    <Logo />
                </div>
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        Welcome Back
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        Sign in to continue watching your favourite videos.
                    </p>
                </div>
                {error && (
                    <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(loginHandler)} className="space-y-5">

                    <Input
                        label="Email Address"
                        placeholder="you@example.com"
                        type="email"
                        {...register("email", {
                            required: "Email is required"
                        })}
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        {...register("password", {
                            required: "Password is required"
                        })}
                    />
                    <Button
                        type="submit"
                        className="mt-3 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-700 hover:shadow-indigo-600/30 disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>

                </form>
                <div className="mt-8 border-t border-slate-100 pt-6 text-center">
                    <p className="text-sm text-slate-500">
                        Don't have an account?{" "}
                        <Link
                            to="/signup"
                            className="font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
                        >
                            Create an account
                        </Link>
                    </p>
                </div>
                <p className="mt-6 text-center text-xs text-slate-400">
                    © 2026 NexStream. All rights reserved.
                </p>
            </div>
        </div>
    );
}

export default Login;