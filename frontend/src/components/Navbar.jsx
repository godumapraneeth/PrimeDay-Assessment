import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Layers3, Menu, X } from "lucide-react"; 
const Navbar = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        toast.success("Logged out successfully");
        setIsMenuOpen(false); 
        navigate("/login");
    };


    const activeLinkStyle = {
        color: '#4f46e5', 
        fontWeight: '600',
    };

    const AuthLinks = () => (
        <>
            <NavLink
                to="/login"
                style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
                className="text-gray-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 font-medium transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
            >
                Sign In
            </NavLink>
            <Link
                to="/register"
                className="text-gray-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 font-medium transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
            >
                Sign Up
            </Link>
        </>
    );

    const LogoutButton = () => (
        <button
            onClick={handleLogout}
            className="text-gray-700 hover:text-indigo-600 border-gray-400 dark:text-gray-300 dark:hover:text-indigo-400 font-medium transition-colors duration-300"
        >
            Logout
        </button>
    );

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                        <Layers3 size={28} />
                        <span>PrimeTrade</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6">
                        {token ? <LogoutButton /> : <AuthLinks />}
                    </div>


                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                            aria-label="Main menu"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isMenuOpen && (
                <div className="md:hidden pb-4 px-2 sm:px-3">
                    <div className="flex flex-col items-center gap-4 pt-2">
                        {token ? <LogoutButton /> : <AuthLinks />}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;