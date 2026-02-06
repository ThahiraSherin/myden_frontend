import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl p-10 max-w-3xl w-full text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
          Welcome to <span className="text-indigo-600">My App</span> 🚀
        </h1>

        <p className="text-gray-600 mb-8 text-lg">
          Manage your account, explore features, and get things done faster —
          all in one place.
        </p>

    
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h3 className="font-semibold text-gray-800">🔒 Secure</h3>
            <p className="text-sm text-gray-600">Your data is safe with us</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h3 className="font-semibold text-gray-800">⚡ Fast</h3>
            <p className="text-sm text-gray-600">Optimized performance</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h3 className="font-semibold text-gray-800">🎯 Simple</h3>
            <p className="text-sm text-gray-600">Easy to use interface</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/register"
            className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-200 transform hover:scale-105"
          >
            Create Account
          </Link>

          <Link
            to="/login"
            className="px-8 py-3 bg-gray-800 text-white font-semibold rounded-lg shadow-md hover:bg-gray-900 transition-all duration-200 transform hover:scale-105"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
