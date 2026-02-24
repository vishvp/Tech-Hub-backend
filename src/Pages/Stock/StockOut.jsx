import React, { useEffect, useState } from "react";

export default function StockIn() {

    const STOCK_API = "http://localhost:5000/api/stocks";
    const PRODUCT_API = "http://localhost:5000/api/products";

    const [stocks, setStocks] = useState([]);
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        product_id: "",
        quantity: "",
        reference: "",
        perform_by: "Admin"
    });

    const fetchData = async () => {
        const stockRes = await fetch(STOCK_API);
        const productRes = await fetch(PRODUCT_API);

        const stockData = await stockRes.json();
        const productData = await productRes.json();

        // Only IN
        const onlyIn = stockData.data.filter(s => s.type === "in");

        setStocks(onlyIn);
        setProducts(productData.data);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch(STOCK_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...formData,
                type: "in",
                source: "purchase",
                create_by: "admin"
            })
        });

        const result = await res.json();

        if (!res.ok) {
            alert(result.message);
            return;
        }

        setShowForm(false);
        setFormData({
            product_id: "",
            quantity: "",
            reference: "",
            perform_by: "Admin"
        });

        fetchData();
    };

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-6">

            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">
                    Stock In (Purchase)
                </h1>

                <button
                    onClick={() => setShowForm(true)}
                    className="px-5 py-2 bg-green-600 text-white rounded"
                >
                    + Add Purchase
                </button>
            </div>

            {/* FORM */}
            {showForm && (
                <div className="bg-white p-6 rounded-xl shadow">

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
                            placeholder="Reference (INV-001)"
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
                                className="px-4 py-2 bg-green-600 text-white rounded"
                            >
                                Save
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
                            <th className="px-6 py-3 text-left">Product</th>
                            <th className="px-6 py-3 text-center">Quantity</th>
                            <th className="px-6 py-3">Reference</th>
                            <th className="px-6 py-3">Performed By</th>
                            <th className="px-6 py-3">Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {stocks.map(s => (
                            <tr key={s._id} className="border-t">
                                <td className="px-6 py-4">
                                    {s.product_id?.product_name}
                                </td>

                                <td className="px-6 py-4 text-green-600 font-bold text-center">
                                    +{s.quantity}
                                </td>

                                <td className="px-6 py-4">{s.reference}</td>

                                <td className="px-6 py-4">{s.perform_by}</td>

                                <td className="px-6 py-4">
                                    {new Date(s.createdAt).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {stocks.length === 0 && (
                    <div className="text-center py-6 text-gray-500">
                        No purchase records found
                    </div>
                )}
            </div>
        </div>
    );
}
