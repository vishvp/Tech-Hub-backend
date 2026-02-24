import React from "react";
import { Link } from "react-router-dom";
import {
    FaTachometerAlt,
    FaArrowDown,
    FaArrowUp,
    FaChartBar,
    FaSignOutAlt,
    FaHistory
} from "react-icons/fa";

const ManagerDashboard = () => {

    const stats = [
        { title: "Total Stock In", value: "1,240", color: "text-green-600", bar: "bg-green-500" },
        { title: "Total Stock Out", value: "850", color: "text-red-600", bar: "bg-red-500" },
        { title: "Total Stock", value: "3,000", color: "text-blue-600", bar: "bg-blue-500" },
        { title: "Total Sales", value: "₹4,85,600", color: "text-slate-900", bar: "bg-slate-800" },
    ];

    const transactions = [
        { id: "#SKU001", name: "Laptop Dell Vostro", status: "Stock In", qty: 10, date: "11-02-2026", type: "in" },
        { id: "#SKU002", name: "Wireless Mouse", status: "Stock Out", qty: 36, date: "11-02-2026", type: "out" },
        { id: "#SKU003", name: "Keyboard Mechanic", status: "Stock In", qty: 15, date: "10-02-2026", type: "in" },
    ];

    return (
        <div className="flex min-h-screen bg-slate-50 font-['Plus_Jakarta_Sans']">

            {/* Sidebar */}
            <aside className="w-64 h-screen fixed left-0 top-0 bg-white border-r border-slate-200 shadow-xl flex flex-col z-50">

                <div className="p-8 text-center border-b border-slate-100">
                    <h1 className="text-xl font-extrabold text-blue-600 tracking-tight">
                        P&P <span className="text-slate-700">Tech Hub</span>
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-2 mt-4">

                    <Link
                        to="/manager/dashboard"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all"
                    >
                        <FaTachometerAlt size={20} />
                        Dashboard
                    </Link>

                    <Link
                        to="../Stock/StockIn.jsx"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all"
                    >
                        <FaArrowDown size={20} />
                        Purchase (Stock In)
                    </Link>

                    <Link
                        to="/manager/stock-out"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all"
                    >
                        <FaArrowUp size={20} />
                        Sales (Stock Out)
                    </Link>

                    <Link
                        to="/manager/reports"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all"
                    >
                        <FaChartBar size={20} />
                        Reports
                    </Link>

                </nav>

                {/* Logout */}
                <div className="p-6 border-t border-slate-100">
                    <button
                        onClick={() => alert("Logout Clicked!")}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all font-bold text-sm"
                    >
                        <FaSignOutAlt size={20} />
                        Logout
                    </button>
                </div>

            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-12">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900">
                            Manager Overview
                        </h2>
                        <p className="text-slate-500 mt-1">
                            Welcome back! Here's what's happening today.
                        </p>
                    </div>
                    <span className="px-5 py-2 bg-slate-900 text-white text-xs font-bold rounded-full shadow-lg">
                        Manager Access
                    </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-[24px] border border-slate-100 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                        >
                            <div className={`w-10 h-1 mb-4 rounded-full ${stat.bar}`}></div>
                            <p className="text-sm font-semibold text-slate-500">{stat.title}</p>
                            <h3 className={`text-2xl font-extrabold mt-2 ${stat.color}`}>{stat.value}</h3>
                        </div>
                    ))}
                </div>

                {/* Transactions */}
                <div className="bg-white p-8 rounded-[24px] shadow-sm border border-slate-100 mt-12">
                    <h5 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <FaHistory size={20} className="text-blue-600" />
                        Recent Transactions
                    </h5>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                                    <th className="px-6 py-4">Transaction ID</th>
                                    <th className="px-6 py-4">Item Name</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                    <th className="px-6 py-4 text-center">Quantity</th>
                                    <th className="px-6 py-4">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {transactions.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-5 font-bold text-blue-600 text-sm">{item.id}</td>
                                        <td className="px-6 py-5 text-sm font-medium text-slate-700">{item.name}</td>
                                        <td className="px-6 py-5 text-center">
                                            <span
                                                className={`px-4 py-1.5 rounded-lg text-xs font-bold ${item.type === "in"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-center text-sm font-semibold text-slate-600">
                                            {item.qty}
                                        </td>
                                        <td className="px-6 py-5 text-sm text-slate-500">
                                            {item.date}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default ManagerDashboard;
