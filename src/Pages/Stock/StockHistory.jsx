import React, { useEffect, useState } from "react";

export default function StockHistory() {

    const API = "http://localhost:5000/api/stock-history";
    const PRODUCT_API = "http://localhost:5000/api/products";

    const [records, setRecords] = useState([]);
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        product_id: "",
        type: "in",
        quantity: "",
        reference: "",
        perform_by: "Admin"
    });

    // 🔥 Fetch Data
    const fetchData = async () => {
        const res = await fetch(API);
        const data = await res.json();
        setRecords(data.data);
    };

    const fetchProducts = async () => {
        const res = await fetch(PRODUCT_API);
        const data = await res.json();
        setProducts(data.data);
    };

    useEffect(() => {
        fetchData();
        fetchProducts();
    }, []);

    // 🔹 Handle Input Change
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 🔹 Submit (Add / Update)
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editId) {
            await fetch(`${API}/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
        } else {
            await fetch(API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
        }

        resetForm();
        fetchData();
    };

    const resetForm = () => {
        setShowForm(false);
        setEditId(null);
        setFormData({
            product_id: "",
            type: "in",
            quantity: "",
            reference: "",
            perform_by: "Admin"
        });
    };

    // 🔹 Edit
    const handleEdit = (item) => {
        setEditId(item._id);
        setShowForm(true);
        setFormData({
            product_id: item.product_id?._id,
            type: item.type,
            quantity: item.quantity,
            reference: item.reference,
            perform_by: item.perform_by
        });
    };

    // 🔹 Delete
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this record?")) return;

        await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        fetchData();
    };

    return (
        <div className="max-w-7xl mx-auto p-6 space-y-6">

            {/* HEADER */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Stock History</h1>

                <button
                    onClick={() => setShowForm(true)}
                    className="px-5 py-2 bg-blue-600 text-white rounded"
                >
                    + Add Entry
                </button>
            </div>

            {/* FORM */}
            {showForm && (
                <div className="bg-white p-6 rounded-xl shadow">

                    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

                        <select
                            name="product_id"
                            value={formData.product_id}
                            onChange={handleChange}
                            className="border px-3 py-2 rounded"
                            required
                        >
                            <option value="">Select Product</option>
                            {products.map(p => (
                                <option key={p._id} value={p._id}>
                                    {p.product_name}
                                </option>
                            ))}
                        </select>

                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="border px-3 py-2 rounded"
                        >
                            <option value="in">Stock In</option>
                            <option value="out">Stock Out</option>
                        </select>

                        <input
                            type="number"
                            name="quantity"
                            placeholder="Quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            className="border px-3 py-2 rounded"
                            required
                        />

                        <input
                            type="text"
                            name="reference"
                            placeholder="Reference"
                            value={formData.reference}
                            onChange={handleChange}
                            className="border px-3 py-2 rounded"
                            required
                        />

                        <input
                            type="text"
                            name="perform_by"
                            placeholder="Performed By"
                            value={formData.perform_by}
                            onChange={handleChange}
                            className="border px-3 py-2 rounded"
                        />

                        <div className="col-span-2 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-4 py-2 bg-gray-200 rounded"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="px-4 py-2 bg-green-600 text-white rounded"
                            >
                                {editId ? "Update" : "Save"}
                            </button>
                        </div>

                    </form>
                </div>
            )}

            {/* TABLE */}
            <div className="bg-white shadow rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Brand</th>
                            <th className="px-6 py-3">Product</th>
                            <th className="px-6 py-3">Type</th>
                            <th className="px-6 py-3 text-center">Qty</th>
                            <th className="px-6 py-3">Reference</th>
                            <th className="px-6 py-3">Performed By</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {records.map(item => (
                            <tr key={item._id} className="border-t">

                                <td className="px-6 py-4">
                                    {new Date(item.date).toLocaleDateString()}
                                </td>

                                <td className="px-6 py-4">
                                    {item.product_id?.brand_id?.brand_name}
                                </td>

                                <td className="px-6 py-4">
                                    {item.product_id?.product_name}
                                </td>

                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${item.type === "in"
                                        ? "bg-green-100 text-green-600"
                                        : "bg-red-100 text-red-600"
                                        }`}>
                                        {item.type.toUpperCase()}
                                    </span>
                                </td>

                                <td className="px-6 py-4 text-center font-semibold">
                                    {item.type === "in" ? "+" : "-"}{item.quantity}
                                </td>

                                <td className="px-6 py-4">
                                    {item.reference}
                                </td>

                                <td className="px-6 py-4">
                                    {item.perform_by}
                                </td>

                                <td className="px-6 py-4 text-right space-x-2">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(item._id)}
                                        className="px-3 py-1 bg-red-100 text-red-600 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>

                {records.length === 0 && (
                    <div className="text-center py-6 text-gray-500">
                        No records found
                    </div>
                )}
            </div>

        </div>
    );
}