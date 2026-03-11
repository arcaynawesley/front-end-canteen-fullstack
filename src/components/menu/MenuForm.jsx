import React, { useState } from 'react';
import api from '../../services/api';

function MenuForm({ item, categories, onClose, onSaved }) {
    const [form, setForm] = useState({
        name: item?.name || '',
        description: item?.description || '',
        price: item?.price || '',
        stock: item?.stock || '',
        category_id: item?.category_id || '',
        is_available: item?.is_available ?? true,
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (item) {
            await api.put(`/menu/${item.id}`, form);
        } else {
            await api.post('/menu', form);
        }
        onSaved();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                    {item ? 'Edit Item' : 'Add New Item'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm"
                        placeholder="Item name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        required
                    />
                    <input
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm"
                        placeholder="Description"
                        value={form.description}
                        onChange={e => setForm({ ...form, description: e.target.value })}
                    />
                    <input
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm"
                        placeholder="Price"
                        type="number"
                        value={form.price}
                        onChange={e => setForm({ ...form, price: e.target.value })}
                        required
                    />
                    <input
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm"
                        placeholder="Stock"
                        type="number"
                        value={form.stock}
                        onChange={e => setForm({ ...form, stock: e.target.value })}
                        required
                    />
                    <select
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm"
                        value={form.category_id}
                        onChange={e => setForm({ ...form, category_id: e.target.value })}
                        required
                    >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                    <div className="flex gap-3 pt-2">
                        <button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg">
                            {item ? 'Update' : 'Add Item'}
                        </button>
                        <button type="button" onClick={onClose} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default MenuForm;