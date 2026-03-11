import React, { useEffect, useState } from 'react';
import Layout from '../common/Layout';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const STATUS_COLORS = {
    pending: 'bg-yellow-100 text-yellow-600',
    preparing: 'bg-blue-100 text-blue-600',
    ready: 'bg-green-100 text-green-600',
    completed: 'bg-gray-100 text-gray-600',
    cancelled: 'bg-red-100 text-red-500',
};

const STATUS_ICONS = {
    pending: '⏳',
    preparing: '👨‍🍳',
    ready: '✅',
    completed: '🎉',
    cancelled: '❌',
};

function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [filter, setFilter] = useState('all');
    const { user } = useAuth();

    useEffect(() => {
        api.get('/orders')
            .then(res => {
                // Filter only current customer's orders
                const myOrders = res.data.filter(o => o.user_id === user?.id);
                setOrders(myOrders);
            })
            .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Filter by status
    const filtered = filter === 'all'
        ? orders
        : orders.filter(o => o.status === filter);

    // Count per status
    const countByStatus = (status) => orders.filter(o => o.status === status).length;

    const totalSpent = orders
        .filter(o => o.status === 'completed')
        .reduce((sum, o) => sum + Number(o.total_amount), 0);

    const TABS = [
        { key: 'all', label: 'All', icon: '📋' },
        { key: 'pending', label: 'Pending', icon: '⏳' },
        { key: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
        { key: 'ready', label: 'Ready', icon: '✅' },
        { key: 'completed', label: 'Completed', icon: '🎉' },
        { key: 'cancelled', label: 'Cancelled', icon: '❌' },
    ];

    return (
        <Layout>
            <h1 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6">
                📋 My Purchase History
            </h1>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-2xl shadow p-4">
                    <p className="text-xs text-gray-500">Total Orders</p>
                    <h2 className="text-2xl font-bold text-blue-500 mt-1">{orders.length}</h2>
                </div>
                <div className="bg-white rounded-2xl shadow p-4">
                    <p className="text-xs text-gray-500">Pending</p>
                    <h2 className="text-2xl font-bold text-yellow-500 mt-1">{countByStatus('pending')}</h2>
                </div>
                <div className="bg-white rounded-2xl shadow p-4">
                    <p className="text-xs text-gray-500">Completed</p>
                    <h2 className="text-2xl font-bold text-green-500 mt-1">{countByStatus('completed')}</h2>
                </div>
                <div className="bg-white rounded-2xl shadow p-4">
                    <p className="text-xs text-gray-500">Total Spent</p>
                    <h2 className="text-2xl font-bold text-orange-500 mt-1">₱{totalSpent.toLocaleString()}</h2>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 mb-4 flex-wrap">
                {TABS.map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setFilter(tab.key)}
                        className={`px-4 py-2 rounded-lg text-xs font-medium transition flex items-center gap-1
                            ${filter === tab.key
                                ? 'bg-orange-500 text-white shadow'
                                : 'bg-white text-gray-500 border hover:bg-gray-50'}`}
                    >
                        <span>{tab.icon}</span>
                        <span>{tab.label}</span>
                        {tab.key !== 'all' && countByStatus(tab.key) > 0 && (
                            <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs font-bold
                                ${filter === tab.key ? 'bg-white text-orange-500' : 'bg-orange-100 text-orange-500'}`}>
                                {countByStatus(tab.key)}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Results count */}
            <p className="text-xs text-gray-400 mb-3">
                Showing {filtered.length} {filter === 'all' ? 'total' : filter} order{filtered.length !== 1 ? 's' : ''}
            </p>

            {/* Orders List */}
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-orange-500"></div>
                </div>
            ) : filtered.length === 0 ? (
                <div className="bg-white rounded-2xl shadow p-12 text-center">
                    <p className="text-5xl mb-3">📭</p>
                    <p className="text-gray-500 font-medium">No {filter === 'all' ? '' : filter} orders found</p>
                    <p className="text-gray-400 text-sm mt-1">
                        {filter === 'all' ? 'Start ordering from the menu!' : `You have no ${filter} orders`}
                    </p>
                    {filter !== 'all' && (
                        <button
                            onClick={() => setFilter('all')}
                            className="mt-4 text-orange-500 text-sm font-medium hover:underline"
                        >
                            View all orders
                        </button>
                    )}
                </div>
            ) : (
                <div className="space-y-3">
                    {filtered.map(order => (
                        <div
                            key={order.id}
                            className="bg-white rounded-2xl shadow hover:shadow-md transition cursor-pointer"
                            onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                        >
                            <div className="flex items-center justify-between flex-wrap gap-3 p-5">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl
                                        ${STATUS_COLORS[order.status]}`}>
                                        {STATUS_ICONS[order.status]}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-800 text-sm">{order.order_number}</p>
                                        <p className="text-xs text-gray-400">
                                            {new Date(order.created_at).toLocaleDateString('en-PH', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${STATUS_COLORS[order.status]}`}>
                                        {STATUS_ICONS[order.status]} {order.status}
                                    </span>
                                    <span className="text-orange-500 font-bold">
                                        ₱{Number(order.total_amount).toLocaleString()}
                                    </span>
                                    <span className="text-gray-400 text-xs">
                                        {selectedOrder?.id === order.id ? '▲' : '▼'}
                                    </span>
                                </div>
                            </div>

                            {/* Expanded Order Items */}
                            {selectedOrder?.id === order.id && (
                                <div className="px-5 pb-5 border-t pt-4">
                                    <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">
                                        Order Items
                                    </p>
                                    <div className="space-y-2">
                                        {order.order_items?.map((item, i) => (
                                            <div key={i} className="flex justify-between items-center text-sm bg-gray-50 rounded-lg p-2">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-lg">🍽️</span>
                                                    <div>
                                                        <p className="text-gray-700 font-medium">{item.menu_item?.name}</p>
                                                        <p className="text-xs text-gray-400">₱{item.price} x {item.quantity}</p>
                                                    </div>
                                                </div>
                                                <span className="text-orange-500 font-semibold">
                                                    ₱{(item.price * item.quantity).toLocaleString()}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-between font-bold text-gray-800 mt-3 pt-3 border-t">
                                        <span>Total Amount</span>
                                        <span className="text-orange-500 text-lg">
                                            ₱{Number(order.total_amount).toLocaleString()}
                                        </span>
                                    </div>

                                    {/* Status Progress Bar */}
                                    <div className="mt-4">
                                        <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Order Progress</p>
                                        <div className="flex items-center gap-1">
                                            {['pending', 'preparing', 'ready', 'completed'].map((s, i) => (
                                                <React.Fragment key={s}>
                                                    <div className={`flex flex-col items-center`}>
                                                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs
                                                            ${order.status === 'cancelled' ? 'bg-gray-200 text-gray-400' :
                                                            ['pending', 'preparing', 'ready', 'completed'].indexOf(order.status) >= i
                                                                ? 'bg-orange-500 text-white'
                                                                : 'bg-gray-200 text-gray-400'}`}>
                                                            {STATUS_ICONS[s]}
                                                        </div>
                                                        <p className="text-xs text-gray-400 mt-1 capitalize hidden sm:block">{s}</p>
                                                    </div>
                                                    {i < 3 && (
                                                        <div className={`flex-1 h-1 rounded ${
                                                            order.status === 'cancelled' ? 'bg-gray-200' :
                                                            ['pending', 'preparing', 'ready', 'completed'].indexOf(order.status) > i
                                                                ? 'bg-orange-500'
                                                                : 'bg-gray-200'}`}
                                                        />
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                        {order.status === 'cancelled' && (
                                            <p className="text-xs text-red-500 mt-2 text-center">❌ This order was cancelled</p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </Layout>
    );
}

export default OrderHistory;