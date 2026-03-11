import React, { useEffect, useState } from 'react';
import Layout from '../common/Layout';
import OrderQueue from './OrderQueue';
import OrderReceipt from './OrderReceipt';
import api from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

function POSInterface() {
    const [items, setItems] = useState([]);
    const [completedOrder, setCompletedOrder] = useState(null);
    const [orderHistory, setOrderHistory] = useState([]);
    const [loadingHistory, setLoadingHistory] = useState(false);
    const { cart, addToCart, removeFromCart, updateQuantity, clearCart, total } = useCart();
    const { user } = useAuth();

    useEffect(() => {
        api.get('/menu').then(res => setItems(res.data.filter(i => i.is_available)));
        if (user?.role === 'customer') {
        fetchOrderHistory();
    }
}, [user?.role]); 

    const fetchOrderHistory = () => {
        setLoadingHistory(true);
        api.get('/orders')
            .then(res => setOrderHistory(res.data))
            .finally(() => setLoadingHistory(false));
    };

    const handleSubmit = async () => {
        if (cart.length === 0) return alert('Cart is empty!');
        const payload = { items: cart.map(i => ({ menu_item_id: i.id, quantity: i.quantity })) };
        const res = await api.post('/orders', payload);
        setCompletedOrder(res.data);
        clearCart();
        if (user?.role === 'customer') fetchOrderHistory();
    };

    const STATUS_COLORS = {
        pending: 'bg-yellow-100 text-yellow-600',
        preparing: 'bg-blue-100 text-blue-600',
        ready: 'bg-green-100 text-green-600',
        completed: 'bg-gray-100 text-gray-500',
        cancelled: 'bg-red-100 text-red-500',
    };

    // Customer View
    if (user?.role === 'customer') {
        return (
            <Layout>
                <h1 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6">🍔 Order Food</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Menu Items */}
                    <div className="lg:col-span-2">
                        <h2 className="text-lg font-semibold text-gray-700 mb-3">Available Menu</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {items.map(item => (
                                <div
                                    key={item.id}
                                    onClick={() => addToCart(item)}
                                    className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-md hover:border-orange-400 border-2 border-transparent transition"
                                >
                                    <div className="text-3xl text-center mb-2">🍽️</div>
                                    <p className="font-semibold text-sm text-gray-800 text-center">{item.name}</p>
                                    <p className="text-orange-500 font-bold text-center text-sm">₱{item.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Cart */}
                    <div className="bg-white rounded-2xl shadow p-5 flex flex-col h-fit sticky top-0">
                        <h2 className="text-lg font-bold text-gray-800 mb-4">🛒 My Cart</h2>
                        {cart.length === 0 ? (
                            <p className="text-gray-400 text-sm text-center py-8">No items added yet</p>
                        ) : (
                            <div className="space-y-3 mb-4">
                                {cart.map(item => (
                                    <div key={item.id} className="flex items-center justify-between gap-2">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-700">{item.name}</p>
                                            <p className="text-xs text-orange-500">₱{item.price}</p>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="bg-gray-200 px-2 py-1 rounded text-sm">-</button>
                                            <span className="text-sm w-6 text-center">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="bg-gray-200 px-2 py-1 rounded text-sm">+</button>
                                            <button onClick={() => removeFromCart(item.id)} className="text-red-400 text-sm ml-1">✕</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="border-t pt-4">
                            <div className="flex justify-between font-bold text-gray-800 mb-4">
                                <span>Total</span>
                                <span className="text-orange-500">₱{(total || 0).toFixed(2)}</span>
                            </div>
                            <button
                                onClick={handleSubmit}
                                disabled={cart.length === 0}
                                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                            >
                                Place Order
                            </button>
                        </div>
                    </div>
                </div>

                {/* Order History */}
                <div className="mt-8">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">📋 My Order History</h2>
                    {loadingHistory ? (
                        <p className="text-gray-500 text-sm">Loading orders...</p>
                    ) : orderHistory.length === 0 ? (
                        <div className="bg-white rounded-2xl shadow p-8 text-center text-gray-400">
                            <p className="text-4xl mb-2">📭</p>
                            <p>No orders yet. Start ordering!</p>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl shadow overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-500 text-left">
                                        <tr>
                                            <th className="px-4 py-3">Order #</th>
                                            <th className="px-4 py-3">Items</th>
                                            <th className="px-4 py-3">Total</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-4 py-3">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orderHistory.map(order => (
                                            <tr key={order.id} className="border-t hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium text-gray-800">
                                                    {order.order_number}
                                                </td>
                                                <td className="px-4 py-3 text-gray-500">
                                                    {order.order_items?.length || 0} item(s)
                                                </td>
                                                <td className="px-4 py-3 text-orange-500 font-semibold">
                                                    ₱{Number(order.total_amount).toLocaleString()}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${STATUS_COLORS[order.status]}`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-gray-400 text-xs">
                                                    {new Date(order.created_at).toLocaleDateString('en-PH', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>

                {/* Receipt Modal */}
                {completedOrder && (
                    <OrderReceipt order={completedOrder} onClose={() => setCompletedOrder(null)} />
                )}
            </Layout>
        );
    }

    // Admin / Cashier POS View
    return (
        <Layout>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Menu Items */}
                <div className="lg:col-span-2">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Select Items</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {items.map(item => (
                            <div
                                key={item.id}
                                onClick={() => addToCart(item)}
                                className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-md hover:border-orange-400 border-2 border-transparent transition"
                            >
                                <div className="text-3xl text-center mb-2">🍽️</div>
                                <p className="font-semibold text-sm text-gray-800 text-center">{item.name}</p>
                                <p className="text-orange-500 font-bold text-center">₱{item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cart */}
                <div className="bg-white rounded-2xl shadow p-5 flex flex-col h-fit sticky top-0">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">🛒 Cart</h2>
                    {cart.length === 0 ? (
                        <p className="text-gray-400 text-sm text-center mt-10">No items added yet</p>
                    ) : (
                        <div className="space-y-3">
                            {cart.map(item => (
                                <div key={item.id} className="flex items-center justify-between gap-2">
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-700">{item.name}</p>
                                        <p className="text-xs text-orange-500">₱{item.price}</p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="bg-gray-200 px-2 py-1 rounded text-sm">-</button>
                                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="bg-gray-200 px-2 py-1 rounded text-sm">+</button>
                                        <button onClick={() => removeFromCart(item.id)} className="text-red-400 text-sm ml-1">✕</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="border-t pt-4 mt-4">
                        <div className="flex justify-between font-bold text-gray-800 mb-4">
                            <span>Total</span>
                            <span className="text-orange-500">₱{(total || 0).toFixed(2)}</span>
                        </div>
                        <button
                            onClick={handleSubmit}
                            disabled={cart.length === 0}
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            </div>

            {/* Order Queue for Admin/Cashier */}
            <div className="mt-6">
                <OrderQueue />
            </div>

            {completedOrder && (
                <OrderReceipt order={completedOrder} onClose={() => setCompletedOrder(null)} />
            )}
        </Layout>
    );
}

export default POSInterface;