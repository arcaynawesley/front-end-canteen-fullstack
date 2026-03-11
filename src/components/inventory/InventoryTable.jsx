import React, { useEffect, useState } from 'react';
import Layout from '../common/Layout';
import LowStockAlert from './LowStockAlert';
import api from '../../services/api';

function InventoryTable() {
    const [items, setItems] = useState([]);
    const [adjustId, setAdjustId] = useState(null);
    const [form, setForm] = useState({ quantity_change: '', reason: '' });

    const fetchItems = () => api.get('/inventory').then(res => setItems(res.data));

    useEffect(() => { fetchItems(); }, []);

    const handleAdjust = async (e) => {
        e.preventDefault();
        await api.patch(`/inventory/${adjustId}/adjust`, form);
        setAdjustId(null);
        setForm({ quantity_change: '', reason: '' });
        fetchItems();
    };

    return (
        <Layout>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">📦 Inventory Management</h1>
            <LowStockAlert />
            <div className="bg-white rounded-2xl shadow overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 text-left">
                        <tr>
                            <th className="px-4 py-3">Item</th>
                            <th className="px-4 py-3">Category</th>
                            <th className="px-4 py-3">Stock</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map(item => (
                            <tr key={item.id} className="border-t hover:bg-gray-50">
                                <td className="px-4 py-3 font-medium text-gray-800">{item.name}</td>
                                <td className="px-4 py-3 text-gray-500">{item.category?.name}</td>
                                <td className="px-4 py-3">
                                    <span className={`font-bold ${item.stock < 10 ? 'text-red-500' : 'text-green-600'}`}>
                                        {item.stock}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`px-2 py-1 rounded-full text-xs ${item.is_available ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                                        {item.is_available ? 'Available' : 'Unavailable'}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <button
                                        onClick={() => setAdjustId(item.id)}
                                        className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded-lg"
                                    >
                                        Adjust Stock
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {adjustId && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
                        <h3 className="text-lg font-bold mb-4 text-gray-800">Adjust Stock</h3>
                        <form onSubmit={handleAdjust} className="space-y-3">
                            <input
                                type="number"
                                placeholder="Quantity change (e.g. 10 or -5)"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm"
                                value={form.quantity_change}
                                onChange={e => setForm({ ...form, quantity_change: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Reason (e.g. Restock)"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm"
                                value={form.reason}
                                onChange={e => setForm({ ...form, reason: e.target.value })}
                                required
                            />
                            <div className="flex gap-3">
                                <button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg">Save</button>
                                <button type="button" onClick={() => setAdjustId(null)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
}

export default InventoryTable;