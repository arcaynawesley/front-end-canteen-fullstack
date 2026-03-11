import React from 'react';

function OrderReceipt({ order, onClose }) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
                <div className="text-center mb-4">
                    <div className="text-5xl mb-2">✅</div>
                    <h2 className="text-xl font-bold text-gray-800">Order Placed!</h2>
                    <p className="text-gray-500 text-sm">{order.order_number}</p>
                </div>

                <div className="border-t border-b py-3 mb-3 space-y-2">
                    {order.order_items?.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                            <span>{item.menu_item?.name} x{item.quantity}</span>
                            <span className="text-orange-500">₱{item.price * item.quantity}</span>
                        </div>
                    ))}
                </div>

                <div className="flex justify-between font-bold text-gray-800 mb-4">
                    <span>Total</span>
                    <span className="text-orange-500">₱{order.total_amount}</span>
                </div>

                <button
                    onClick={onClose}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-xl font-semibold"
                >
                    Done
                </button>
            </div>
        </div>
    );
}

export default OrderReceipt;