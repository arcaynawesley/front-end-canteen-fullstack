import React from 'react';
import { useAuth } from '../../context/AuthContext';

function Navbar() {
    const { user } = useAuth();

    return (
        <div className="sticky top-0 z-30 bg-white shadow px-4 lg:px-6 py-4 flex items-center justify-between">
            {/* Left spacer for mobile hamburger */}
            <div className="lg:hidden w-10" />

            <h2 className="text-base lg:text-xl font-semibold text-gray-700 truncate">
                Welcome, <span className="text-orange-500">{user?.name}</span> 👋
            </h2>
            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs lg:text-sm font-medium capitalize">
                {user?.role}
            </span>
        </div>
    );
}

export default Navbar;