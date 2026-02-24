import React, { useEffect, useState } from "react";

export default function StockOut() {

    const STOCK_API = "http://localhost:5000/api/stocks";
    const PRODUCT_API = "http://localhost:5000/api/products";

    const [showForm, setShowForm] = useState(false);
    const [stocks, setStocks] = useState([]);
    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        product_id: "",
        quantity: "",
        reference: "",
        perform_by: "SalesUser"
    });

    // 🔥 Fetch Data
    const fetchData = async () => {
        const stockRes = await fetch(STOCK_API);
        const productRes = await fetch(PRODUCT_API);

        const stockData = await stockRes.json();
        const productData = await productRes.json();

        // Only Stock OUT records
        const stockOutOnly = stockData.data.filter(s => s.type === "out");

        setStocks(stockOutOnly);
        setProducts(productData.data);
    };

    useEffect(() => {
        fetchData();
    }, []);

    // 🔹 Handle Input Change
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 🔹 Submit Stock OUT
    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch(STOCK_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...formData,
                type: "out",
                source: "sale",
                create_by: "sales"
            })
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message);
            return;
        }

        setShowForm(false);
        setFormData({
            product_id: "",
            quantity: "",
            reference: "",
            perform_by: "SalesUser"
        });

        fetchData();
    };

    // ======================
    // 🔹 FORM PAGE
    // ======================
    if (showForm) {
        return (
            <div className="min-h-screen bg-gray-50 p-8">
                <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">

                    <h2 className="text-xl font-bold mb-6">
                        Add Sale (Stock Out)
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <select
                            name="product_id"
                            value={formData.product_id}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            required
                        >
                            <option value="">Select Product</option>
                            {products.map(p => (
                                <option key={p._id} value={p._id}>
                                    {p.product_name} (Stock: {p.current_stock})
                                </option>
                            ))}
                        </select>

                        <input
                            type="number"
                            name="quantity"
                            placeholder="Quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            required
                        />

                        <input
                            type="text"
                            name="reference"
                            placeholder="Sale Reference (SALE-001)"
                            value={formData.reference}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                        />

                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 bg-gray-200 rounded"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="px-4 py-2 bg-red-600 text-white rounded"
                            >
                                Save Sale
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    // ======================
    // 🔹 LIST PAGE
    // ======================
    return (
        <div className="max-w-6xl mx-auto p-6 space-y-6">

            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">
                    Sales (Stock Out)
                </h1>

                <button
                    onClick={() => setShowForm(true)}
                    className="px-5 py-2 bg-red-600 text-white rounded"
                >
                    + Add Sale
                </button>
            </div>

            <div className="bg-white shadow rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left">Product</th>
                            <th className="px-6 py-3 text-center">Quantity</th>
                            <th className="px-6 py-3 text-left">Reference</th>
                            <th className="px-6 py-3 text-left">Performed By</th>
                            <th className="px-6 py-3 text-left">Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {stocks.map(item => (
                            <tr key={item._id} className="border-t">
                                <td className="px-6 py-4">
                                    {item.product_id?.product_name}
                                </td>

                                <td className="px-6 py-4 text-center text-red-600 font-semibold">
                                    -{item.quantity}
                                </td>

                                <td className="px-6 py-4">
                                    {item.reference}
                                </td>

                                <td className="px-6 py-4">
                                    {item.perform_by}
                                </td>

                                <td className="px-6 py-4">
                                    {new Date(item.createdAt).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {stocks.length === 0 && (
                    <div className="text-center py-6 text-gray-500">
                        No sales records found
                    </div>
                )}
            </div>
        </div>
    );
}
