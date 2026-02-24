import React, { useEffect, useState } from "react";

import {
    Chart as ChartJS,
    BarElement,
    ArcElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
    BarElement,
    ArcElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
);

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/dashboard");

            if (!response.ok) {
                throw new Error("Failed to fetch dashboard data");
            }

            const result = await response.json();
            setData(result.data);
        } catch (error) {
            console.error("Dashboard Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <h2 className="text-center mt-10">Loading...</h2>;
    if (!data) return <h2 className="text-center mt-10">No Data Found</h2>;

    // 📊 Bar Chart Data
    const barData = {
        labels: ["Stock In", "Stock Out"],
        datasets: [
            {
                label: "Stock Movement",
                data: [data.totalStockIn, data.totalStockOut],
                backgroundColor: ["#16a34a", "#dc2626"],
            },
        ],
    };

    // 🍩 Doughnut Chart Data
    const doughnutData = {
        labels: ["Products", "Categories", "Brands"],
        datasets: [
            {
                data: [
                    data.totalProducts,
                    data.totalCategories,
                    data.totalBrands,
                ],
                backgroundColor: ["#3b82f6", "#f59e0b", "#8b5cf6"],
            },
        ],
    };

    return (
        <div className="p-6">

            {/* 🔢 Summary Cards */}
            <div className="grid grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-4 shadow rounded">
                    <h3 className="text-gray-500">Total Products</h3>
                    <h2 className="text-2xl font-bold">{data.totalProducts}</h2>
                </div>

                <div className="bg-white p-4 shadow rounded">
                    <h3 className="text-gray-500">Total Categories</h3>
                    <h2 className="text-2xl font-bold">{data.totalCategories}</h2>
                </div>

                <div className="bg-white p-4 shadow rounded">
                    <h3 className="text-gray-500">Total Brands</h3>
                    <h2 className="text-2xl font-bold">{data.totalBrands}</h2>
                </div>

                <div className="bg-white p-4 shadow rounded">
                    <h3 className="text-gray-500">Inventory Value</h3>
                    <h2 className="text-2xl font-bold">
                        ₹ {data.totalInventoryValue}
                    </h2>
                </div>
            </div>

            {/* 📊 Charts */}
            <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 shadow rounded">
                    <h3 className="mb-4 font-semibold">Stock Movement</h3>
                    <Bar data={barData} />
                </div>

                <div className="bg-white p-6 shadow rounded">
                    <h3 className="mb-4 font-semibold">System Overview</h3>
                    <Doughnut data={doughnutData} />
                </div>
            </div>

            {/* ⚠ Low Stock Products */}
            <div className="bg-white p-6 shadow rounded">
                <h3 className="mb-4 font-semibold text-red-600">
                    Low Stock Products
                </h3>

                {data.lowStockProducts.length === 0 ? (
                    <p>No Low Stock Products</p>
                ) : (
                    <table className="w-full border">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="p-2 border">Product</th>
                                <th className="p-2 border">Current Stock</th>
                                <th className="p-2 border">Min Level</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.lowStockProducts.map((item) => (
                                <tr key={item._id}>
                                    <td className="p-2 border">
                                        {item.product_name}
                                    </td>
                                    <td className="p-2 border text-red-600">
                                        {item.current_stock}
                                    </td>
                                    <td className="p-2 border">
                                        {item.min_stock_level}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

        </div>
    );
}