import React, { useEffect, useState } from 'react';
import Layout from '../common/Layout';
import SalesChart from './SalesChart';
import CategoryPieChart from './CategoryPieChart';
import OrderTrendChart from './OrderTrendChart';
import api from '../../services/api';

function AdminDashboard() {
    const [summary, setSummary] = useState({
        total_sales: 0,
        total_orders: 0,
        average_order_value: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/reports/summary')
            .then(res => setSummary(res.data))
            .catch(err => console.log(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <Layout>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>

            {loading ? (
                <p className="text-gray-500">Loading...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-sm text-gray-500">Total Sales</p>
                        <h2 className="text-3xl font-bold text-orange-500 mt-1">
                            ₱{Number(summary.total_sales).toLocaleString()}
                        </h2>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-sm text-gray-500">Total Orders</p>
                        <h2 className="text-3xl font-bold text-blue-500 mt-1">
                            {summary.total_orders}
                        </h2>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-sm text-gray-500">Average Order Value</p>
                        <h2 className="text-3xl font-bold text-green-500 mt-1">
                            ₱{Number(summary.average_order_value).toFixed(2)}
                        </h2>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Daily Sales</h3>
                    <SalesChart />
                </div>
                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Sales by Category</h3>
                    <CategoryPieChart />
                </div>
            </div>
            <div className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Order Trend (Last 30 Days)</h3>
                <OrderTrendChart />
            </div>
        </Layout>
    );
}

export default AdminDashboard;