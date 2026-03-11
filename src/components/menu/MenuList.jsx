import React, { useEffect, useState } from 'react';
import Layout from '../common/Layout';
import MenuItemCard from './MenuItemCard';
import MenuForm from './MenuForm';
import OrderReceipt from '../orders/OrderReceipt';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

function MenuList() {
    const [items, setItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showCart, setShowCart] = useState(false);
    const [completedOrder, setCompletedOrder] = useState(null);
    const { user } = useAuth();
    const { cart, addToCart, removeFromCart, updateQuantity, clearCart, total } = useCart();

    const fetchItems = () => {
        api.get('/menu').then(res => setItems(res.data)).finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchItems();
        api.get('/categories').then(res => setCategories(res.data));
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Delete this item?')) {
            await api.delete(`/menu/${id}`);
            fetchItems();
        }
    };

    const handleToggle = async (id) => {
        await api.patch(`/menu/${id}/toggle`);
        fetchItems();
    };

    const handlePlaceOrder = async () => {
        if (cart.length === 0) return alert('Cart is empty!');
        const payload = {
            items: cart.map(i => ({ menu_item_id: i.id, quantity: i.quantity }))
        };
        const res = await api.post('/orders', payload);
        setCompletedOrder(res.data);
        clearCart();
        setShowCart(false);
    };

    const filtered = items.filter(item => {
        const matchCat = selectedCategory === 'All' || item.category?.name === selectedCategory;
        const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
        // Customers only see available items
        const matchAvail = user?.role !== 'customer' || item.is_available;
        return matchCat && matchSearch && matchAvail;
    });

    return (
        <Layout>
            <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
                <h1 className="text-xl lg:text-2xl font-bold text-gray-800">
                    {user?.role === 'customer' ? '🍔 Browse Menu' : 'Menu Management'}
                </h1>
                <div className="flex gap-3">
                    {/* Cart Button for Customer */}
                    {user?.role === 'customer' && (
                        <button
                            onClick={() => setShowCart(true)}
                            className="relative bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                        >
                            🛒 Cart
                            {cart.length > 0 && (
                                <span className="bg-white text-orange-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                    {cart.reduce((sum, i) => sum + i.quantity, 0)}
                                </span>
                            )}
                        </button>
                    )}
                    {user?.role === 'admin' && (
                        <button
                            onClick={() => { setEditItem(null); setShowForm(true); }}
                            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm"
                        >
                            + Add Item
                        </button>
                    )}
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-6 flex-wrap">
                <input
                    type="text"
                    placeholder="Search menu..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <button
                    onClick={() => setSelectedCategory('All')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${selectedCategory === 'All' ? 'bg-orange-500 text-white' : 'bg-white text-gray-600 border'}`}
                >
                    All
                </button>
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${selectedCategory === cat.name ? 'bg-orange-500 text-white' : 'bg-white text-gray-600 border'}`}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Menu Grid */}
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-orange-500"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filtered.map(item => (
                        <MenuItemCard
                            key={item.id}
                            item={item}
                            userRole={user?.role}
                            onDelete={handleDelete}
                            onToggle={handleToggle}
                            onEdit={() => { setEditItem(item); setShowForm(true); }}
                            onAddToCart={() => addToCart(item)}
                        />
                    ))}
                </div>
            )}

            {/* Admin Form Modal */}
            {showForm && (
                <MenuForm
                    item={editItem}
                    categories={categories}
                    onClose={() => setShowForm(false)}
                    onSaved={() => { setShowForm(false); fetchItems(); }}
                />
            )}

            {/* Cart Sidebar Modal for Customer */}
            {showCart && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
                    <div className="bg-white w-full max-w-sm h-full flex flex-col shadow-xl">
                        {/* Cart Header */}
                        <div className="flex items-center justify-between p-5 border-b">
                            <h2 className="text-xl font-bold text-gray-800">🛒 My Cart</h2>
                            <button
                                onClick={() => setShowCart(false)}
                                className="text-gray-400 hover:text-gray-600 text-2xl"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-5">
                            {cart.length === 0 ? (
                                <div className="text-center py-20">
                                    <p className="text-5xl mb-3">🛒</p>
                                    <p className="text-gray-400">Your cart is empty</p>
                                    <p className="text-gray-400 text-sm mt-1">Add items from the menu</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {cart.map(item => (
                                        <div key={item.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                                            <div className="text-2xl">🍽️</div>
                                            <div className="flex-1">
                                                <p className="font-medium text-sm text-gray-800">{item.name}</p>
                                                <p className="text-orange-500 text-sm font-bold">₱{item.price}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center text-sm font-bold"
                                                >
                                                    -
                                                </button>
                                                <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="w-7 h-7 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold"
                                                >
                                                    +
                                                </button>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-red-400 hover:text-red-600 ml-1 text-lg"
                                                >
                                                    🗑️
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Cart Footer */}
                        <div className="p-5 border-t bg-white">
                            <div className="flex justify-between text-gray-600 text-sm mb-1">
                                <span>Items ({cart.reduce((sum, i) => sum + i.quantity, 0)})</span>
                                <span>₱{(total || 0).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-gray-800 text-lg mb-4">
                                <span>Total</span>
                                <span className="text-orange-500">₱{(total || 0).toFixed(2)}</span>
                            </div>
                            <button
                                onClick={handlePlaceOrder}
                                disabled={cart.length === 0}
                                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Place Order 🎉
                            </button>
                            <button
                                onClick={() => setShowCart(false)}
                                className="w-full mt-2 bg-gray-100 hover:bg-gray-200 text-gray-600 py-2 rounded-xl text-sm"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Receipt Modal */}
            {completedOrder && (
                <OrderReceipt
                    order={completedOrder}
                    onClose={() => setCompletedOrder(null)}
                />
            )}
        </Layout>
    );
}

export default MenuList;