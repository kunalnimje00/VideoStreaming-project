
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";

import { login as loginAction } from "../../store/authSlice";
import Logo from "../Logo";
import { Button, Input } from "../Common/index";
import userService from "../../api/userService";

function Signup() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { register, handleSubmit } = useForm();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const registerHandler = async (data) => {
        setError("");
        setLoading(true);

        try {
            const formData = new FormData();

            formData.append("fullname", data.fullName);
            formData.append("username", data.username);
            formData.append("email", data.email);
            formData.append("password", data.password);

            await userService.registerUser(formData);

            const userResponse = await userService.getCurrentUser();

            dispatch(
                loginAction({
                    userData: userResponse.data ?? userResponse
                })
            );

            navigate("/");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-6">

            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

            <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-white p-6 shadow-2xl sm:p-8">

                <div className="mb-4 flex justify-center">
                    <Logo width="80px" />
                </div>

                <div className="mb-4 text-center">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                        Create Account
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Register to continue watching your favourite videos.
                    </p>
                </div>

                {error && (
                    <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit(registerHandler)}
                    className="space-y-3"
                >
                    <Input
                        label="Email Address"
                        placeholder="you@example.com"
                        type="email"
                        {...register("email", {
                            required: "Email is required"
                        })}
                    />

                    <Input
                        label="Username"
                        placeholder="Choose a username"
                        {...register("username", {
                            required: "Username is required"
                        })}
                    />

                    <Input
                        label="Full Name"
                        placeholder="Enter your full name"
                        {...register("fullName", {
                            required: "Full name is required"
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
                        className="mt-1 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-700 hover:shadow-indigo-600/30 disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </Button>
                </form>

                <div className="mt-5 border-t border-slate-100 pt-4 text-center">
                    <p className="text-sm text-slate-500">
                        Already Registered?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
                        >
                            Login
                        </Link>
                    </p>
                </div>

                <p className="mt-4 text-center text-xs text-slate-400">
                    © 2026 NexStream. All rights reserved.
                </p>

            </div>
        </div>
    );
}

export default Signup;
