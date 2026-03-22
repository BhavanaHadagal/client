import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:4000/api/user/login",
        {
          email,
          password,
        }
      );

      setLoading(false);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        alert("Login successful");

        navigate("/dashboard");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      setLoading(false);
      alert("Login failed");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-black text-white items-center justify-center p-12">
        <div className="max-w-md">
          <h2 className="text-4xl font-bold mb-4">
            Welcome back to GolfGives
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            Check your scores, track your impact, and see if you've won this month's draw.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">

          {/* Back */}
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-black mb-8"
          >
            <ArrowLeft size={14} /> Back to home
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Log in
          </h1>

          <p className="text-gray-500 mb-8">
            Enter your credentials to continue
          </p>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                "Log in"
              )}
            </button>
          </form>

          <p className="text-sm text-gray-500 text-center mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-medium hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}