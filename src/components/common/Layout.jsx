import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

function Layout({ children }) {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-100">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden min-w-0">
                <div className="flex-shrink-0">
                    <Navbar />
                </div>
                <div className="flex-1 overflow-y-auto p-4 lg:p-6">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Layout;