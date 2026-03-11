import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const STATUS_COLORS = {
    pending: 'bg-yellow-100 text-yellow-600',
    preparing: 'bg-blue-100 text-blue-600',
    ready: 'bg-green-100 text-green-600',
    completed: 'bg-gray-100 text-gray-500',
    cancelled: 'bg-red-100 text-red-500',
};

function OrderQueue() {
    const [orders, setOrders] = useState([]);

    const fetchOrders = () => {
        api.get('/orders').then(res => setOrders(res.data.slice(0, 10)));
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 10000);
        return () => clearInterval(interval);
    }, []);

    const updateStatus = async (id, status) => {
        await api.patch(`/orders/${id}/status`, { status });
        fetchOrders();
    };

    const nextStatus = { pending: 'preparing', preparing: 'ready', ready: 'completed' };

    return (
        <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📋 Order Queue</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-left text-gray-500 border-b">
                            <th className="pb-2">Order #</th>
                            <th className="pb-2">Items</th>
                            <th className="pb-2">Total</th>
                            <th className="pb-2">Status</th>
                            <th className="pb-2">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id} className="border-b hover:bg-gray-50">
                                <td className="py-2 font-medium">{order.order_number}</td>
                                <td className="py-2">{order.order_items?.length} items</td>
                                <td className="py-2 text-orange-500 font-semibold">₱{order.total_amount}</td>
                                <td className="py-2">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[order.status]}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="py-2">
                                    {nextStatus[order.status] && (
                                        <button
                                            onClick={() => updateStatus(order.id, nextStatus[order.status])}
                                            className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1 rounded-lg"
                                        >
                                            → {nextStatus[order.status]}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default OrderQueue;