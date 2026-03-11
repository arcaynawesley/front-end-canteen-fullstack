import React, { useEffect, useState } from 'react';
import Layout from '../common/Layout';
import SalesChart from './SalesChart';
import CategoryPieChart from './CategoryPieChart';
import OrderTrendChart from './OrderTrendChart';
import api from '../../services/api';

function ReportsPage() {
    const [bestSelling, setBestSelling] = useState([]);

    useEffect(() => {
        api.get('/reports/best-selling').then(res => setBestSelling(res.data));
    }, []);

    return (
        <Layout>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">📈 Sales Reports</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Daily Sales Revenue</h3>
                    <SalesChart />
                </div>
                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Sales by Category</h3>
                    <CategoryPieChart />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Order Trend (30 Days)</h3>
                <OrderTrendChart />
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">🏆 Best Selling Items</h3>
                <table className="w-full text-sm">
                    <thead className="text-left text-gray-500 border-b">
                        <tr>
                            <th className="pb-2">#</th>
                            <th className="pb-2">Item</th>
                            <th className="pb-2">Qty Sold</th>
                            <th className="pb-2">Revenue</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bestSelling.map((item, i) => (
                            <tr key={i} className="border-b hover:bg-gray-50">
                                <td className="py-2 text-gray-400">{i + 1}</td>
                                <td className="py-2 font-medium text-gray-800">{item.menu_item?.name}</td>
                                <td className="py-2 text-blue-500 font-semibold">{item.total_quantity}</td>
                                <td className="py-2 text-orange-500 font-semibold">₱{Number(item.total_revenue).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}

export default ReportsPage;