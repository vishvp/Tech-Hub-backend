import { useEffect, useState } from "react";

export default function Brand() {
    const API_URL = "http://localhost:5000/api/brands";

    const [brands, setBrands] = useState([]);
    const [brand_name, setBrandName] = useState("");
    const [description, setDescription] = useState("");
    const [editId, setEditId] = useState(null);

    // 🔥 Fetch Brands
    const fetchBrands = async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            setBrands(data.data);
        } catch (error) {
            console.error("Error fetching brands:", error);
        }
    };

    useEffect(() => {
        fetchBrands();
    }, []);

    // ✅ Add or Update Brand
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!brand_name.trim()) return;

        try {
            if (editId) {
                // UPDATE
                await fetch(`${API_URL}/${editId}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        brand_name,
                        description,
                    }),
                });
            } else {
                // CREATE
                await fetch(API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        brand_name,
                        description,
                        status: true,
                    }),
                });
            }

            setBrandName("");
            setDescription("");
            setEditId(null);
            fetchBrands();
        } catch (error) {
            console.error("Error saving brand:", error);
        }
    };

    // ✏️ Edit
    const handleEdit = (brand) => {
        setEditId(brand._id);
        setBrandName(brand.brand_name);
        setDescription(brand.description);
    };

    // ❌ Delete
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this brand?")) return;

        try {
            await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
            });

            fetchBrands();
        } catch (error) {
            console.error("Error deleting brand:", error);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">

            {/* HEADER */}
            <h1 className="text-2xl font-bold text-gray-800">
                Brand Management
            </h1>

            {/* FORM */}
            <div className="bg-white p-6 rounded-xl shadow border">
                <h2 className="text-lg font-semibold mb-4">
                    {editId ? "Edit Brand" : "Add Brand"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Brand Name"
                        value={brand_name}
                        onChange={(e) => setBrandName(e.target.value)}
                        className="w-full border px-3 py-2 rounded-md"
                        required
                    />

                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full border px-3 py-2 rounded-md"
                    />

                    <button
                        type="submit"
                        className={`px-5 py-2 rounded-md text-white ${editId ? "bg-blue-600" : "bg-green-600"
                            }`}
                    >
                        {editId ? "Update Brand" : "Add Brand"}
                    </button>
                </form>
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-xl shadow border overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            <th className="px-6 py-3 text-left">#</th>
                            <th className="px-6 py-3 text-left">Brand Name</th>
                            <th className="px-6 py-3 text-left">Description</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {brands.map((brand, i) => (
                            <tr key={brand._id} className="border-t">
                                <td className="px-6 py-4">{i + 1}</td>
                                <td className="px-6 py-4 font-medium">
                                    {brand.brand_name}
                                </td>
                                <td className="px-6 py-4">
                                    {brand.description}
                                </td>

                                <td className="px-6 py-4 text-right space-x-2">
                                    <button
                                        onClick={() => handleEdit(brand)}
                                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded-md"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(brand._id)}
                                        className="px-3 py-1 bg-red-100 text-red-600 rounded-md"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {brands.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        No brands available
                    </div>
                )}
            </div>
        </div>
    );
}
