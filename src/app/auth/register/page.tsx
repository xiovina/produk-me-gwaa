'use client'

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Eye, EyeOff, User, Mail, Lock, ArrowLeft, Key } from "lucide-react";

export default function HomePage()  {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [fromData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const router = useRouter();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...fromData,[name]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!acceptedTerms) {
            alert("you must accpet the Treams and conditions to reister.");
            return;
        }

        if (!fromData.password || fromData.password !== fromData.confirmPassword){
            alert("Passwords do not match.");
            return;
        }

        console.log("Form submitted:", fromData);
        router .push("/auth/login");
    };

    const getPasswordStrength = (Password: string) => {
        if (Password.length >= 12) return { text:"strong", color:"text-green-600"};
        if (Password.length >= 8) return { text:"medium", color:"text-yellow-600"};
        return { text:"weak", color:"text-red-600"};
    };

    const passwordStrength = getPasswordStrength(fromData.password)
    const isFormValid = acceptedTerms && Boolean(fromData.password) && (fromData.password === fromData.confirmPassword)

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4">
            <div className="w-full max-w-sm">
                <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white/80 p-5 shadow-xl backdrop-blur-sm">
                    <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 to-blue-600/10" />
                    <div className="relative z-10">
                        <a href="/auth/login" className="mb-4 flex items-center gap-2 text-gray-600 hover:text-blue-800">
                           <ArrowLeft className="w-4 h-4"/>
                           back to login
                        </a>
                        <div className="mb-4 text-center">
                            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-800 shadow-lg">
                               <User className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="mb-2 text-xl font-bold text-gray-800">Create Account</h1>
                            <p className="text-gray-600">join us today! it take only a few steps.</p>
                        </div>

                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700" htmlFor="name">name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                type="text"
                                id="name"
                                name="name"
                                value={fromData.name}
                                onChange={handleInputChange}
                                placeholder="your full name"
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 placeholder:text-slate-400"
                                required
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700" htmlFor="email">email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                type="email"
                                id="email"
                                name="email"
                                value={fromData.email}
                                onChange={handleInputChange}
                                placeholder="your email address"
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 placeholder:text-slate-400"
                                required
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700" htmlFor="password">password</label>
                            <div className="relative">
                                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                value={fromData.password}
                                onChange={handleInputChange}
                                placeholder="your password"
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 placeholder:text-slate-400"
                                required
                                />
                                <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {fromData.password && (
                                <p className={`text-sm font-medium ${passwordStrength.color}`}>
                                    {passwordStrength.text}
                                </p>
                            )}
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700" htmlFor="confirmPassword">confirm password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                type={showConfirmPassword ? "text" : "password"}
                                id="confirmPassword"
                                name="confirmPassword"
                                value={fromData.confirmPassword}
                                onChange={handleInputChange}
                                placeholder="confirm your password"
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 placeholder:text-slate-400"
                                required
                                />
                                 <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover"
                                >
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {fromData.confirmPassword && (
                                <p className={`text-sm font-medium ${
                                    fromData.password === fromData.confirmPassword
                                        ? "text-green-600"
                                        : "text-red-600"
                                }`}>
                                    {fromData.password === fromData.confirmPassword
                                        ? "Passwords match"
                                        : "Passwords do not match"}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center">
                            <input
                            type="checkbox"
                            id="terms"
                            checked={acceptedTerms}
                            onChange={(e) => setAcceptedTerms(e.target.checked)}
                            className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="terms" className="text-sm text-gray-600 ml-2">
                                I agree to the terms and conditions
                            </label>
                        </div>
                        <button
                            type="submit"
                            disabled={!isFormValid}
                            className={`w-full py-3 rounded-xl font-bold text-white transition-all duration-300 mt-1 ${
                                isFormValid
                                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg shadow-blue-500/30 hover:-translate-y-0.5'
                                    : 'bg-slate-300 cursor-not-allowed text-slate-500'
                            }`}
                        >
                            Register
                        </button>
                    </form>
                        <div className="text-center">
                            <p className="mt-3 border-t border-slate-200/60 pt-3 text-center text-sm text-gray-600">
                                alredy have an account ?
                                <a href="/auth/login" className="text-blue-600 hover:underline"> Login</a>
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );

}