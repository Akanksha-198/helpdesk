import Link from "next/link";
import { FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { MdSupportAgent } from "react-icons/md"; // Hero icon

export default function LandingPage() {
  return (
    <section className="relative grid place-items-center min-h-screen bg-[#0f111a] overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-purple-700 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-blue-600 rounded-full blur-3xl opacity-25 animate-pulse"></div>

      <div className="relative z-10 text-center space-y-8 p-10 rounded-3xl shadow-2xl bg-gray-900/40 backdrop-blur-md max-w-lg">
        {/* Hero Icon */}
        <div className="flex justify-center mb-4">
          <MdSupportAgent className="w-16 h-16 text-white bg-purple-600 p-3 rounded-full shadow-lg" />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
          Smart Helpdesk
        </h1>

        <p className="text-gray-300 text-lg md:text-xl drop-shadow-sm">
          Raise tickets, get AI-suggested solutions, and resolve faster. Start by logging in or creating a new account.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
          <Link
            href="/auth/login"
            className="inline-flex items-center gap-2 justify-center rounded-lg bg-purple-600 text-white px-6 py-3 font-semibold shadow-lg hover:bg-purple-700 transition transform hover:-translate-y-1 hover:scale-105"
          >
            <FaSignInAlt className="w-5 h-5" />
            Login
          </Link>

          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 justify-center rounded-lg border border-white/30 text-white px-6 py-3 font-semibold shadow hover:bg-white/10 transition transform hover:-translate-y-1 hover:scale-105"
          >
            <FaUserPlus className="w-5 h-5" />
            Register
          </Link>
        </div>
      </div>
    </section>
  );
}
