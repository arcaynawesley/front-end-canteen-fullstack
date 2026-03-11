import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../../services/api';

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

function CategoryPieChart() {
    const [data, setData] = useState([]);

    useEffect(() => {
        api.get('/reports/categories')
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <ResponsiveContainer width="100%" height={250}>
            <PieChart>
                <Pie data={data} dataKey="total" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                    {data.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
    );
}

export default CategoryPieChart;