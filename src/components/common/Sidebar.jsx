import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const adminLinks = [
        { to: '/dashboard', icon: '📊', label: 'Dashboard' },
        { to: '/menu', icon: '🍔', label: 'Menu' },
        { to: '/orders', icon: '📋', label: 'Orders' },
        { to: '/inventory', icon: '📦', label: 'Inventory' },
        { to: '/reports', icon: '📈', label: 'Reports' },
        { to: '/users', icon: '👥', label: 'User Management' },
    ];

    const cashierLinks = [
        { to: '/orders', icon: '📋', label: 'POS Orders' },
        { to: '/menu', icon: '🍔', label: 'Menu' },
        { to: '/inventory', icon: '📦', label: 'Inventory' },
    ];

   const customerLinks = [
        { to: '/menu', icon: '🍔', label: 'Browse Menu' },
        { to: '/orders', icon: '🛒', label: 'Place Order' },
        { to: '/history', icon: '📋', label: 'Purchase History' },
    ];
 
    const links = user?.role === 'admin' ? adminLinks
        : user?.role === 'cashier' ? cashierLinks
        : customerLinks;

    const SidebarContent = () => (
        <div className="bg-gray-900 text-white w-64 min-h-screen flex flex-col">
            <div className="p-6 border-b border-gray-700">
                <h1 className="text-2xl font-bold text-orange-500">🍽️ Canteen</h1>
                <p className="text-sm text-gray-400 mt-1 capitalize">{user?.role} Panel</p>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {links.map(link => (
                    <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition text-sm font-medium
                            ${location.pathname === link.to
                                ? 'bg-orange-500 text-white'
                                : 'text-gray-300 hover:bg-gray-700'}`}
                    >
                        <span>{link.icon}</span>
                        {link.label}
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-700">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p className="text-sm font-medium text-white">{user?.name}</p>
                        <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition text-sm"
                >
                    Logout
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                className="lg:hidden fixed top-4 left-4 z-50 bg-gray-900 text-white p-2 rounded-lg shadow-lg"
                onClick={() => setMobileOpen(!mobileOpen)}
            >
                {mobileOpen ? '✕' : '☰'}
            </button>

            {/* Mobile Overlay */}
            {mobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Mobile Sidebar */}
            <div className={`lg:hidden fixed top-0 left-0 z-40 h-full transform transition-transform duration-300
                ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <SidebarContent />
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:block flex-shrink-0">
                <SidebarContent />
            </div>
        </>
    );
}

export default Sidebar;