import { useEffect, useState } from "react";

export default function CategoryList() {
    const [categories, setCategories] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editValue, setEditValue] = useState("");

    const [newCategory, setNewCategory] = useState("");
    const [showAddForm, setShowAddForm] = useState(false);

    const API_URL = "http://localhost:5000/api/categories";

    // 🔥 Fetch Categories From Backend
    const fetchCategories = async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            setCategories(data.data); // because backend sends { success, data }
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // ✅ Add Category (POST)
    const handleAddCategory = async () => {
        if (!newCategory.trim()) return;

        try {
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: newCategory })
            });

            setNewCategory("");
            setShowAddForm(false);
            fetchCategories(); // refresh list
        } catch (error) {
            console.error("Error adding category:", error);
        }
    };

    // ✅ Update Category (PUT)
    const handleUpdate = async () => {
        if (!editValue.trim()) return;

        try {
            await fetch(`${API_URL}/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: editValue })
            });

            setEditId(null);
            setEditValue("");
            fetchCategories();
        } catch (error) {
            console.error("Error updating:", error);
        }
    };

    // ✅ Delete Category
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this category?")) return;

        try {
            await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            fetchCategories();
        } catch (error) {
            console.error("Error deleting:", error);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">

            {/* HEADER */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Categories
                    </h1>
                    <p className="text-sm text-gray-500">
                        Manage your product categories
                    </p>
                </div>

                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="px-5 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
                >
                    + Add Category
                </button>
            </div>

            {/* ADD FORM */}
            {showAddForm && (
                <div className="mb-6 bg-white border rounded-xl p-4 shadow-sm">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            placeholder="Enter category name"
                            className="flex-1 border rounded-md px-3 py-2 text-sm
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <button
                            onClick={handleAddCategory}
                            className="px-5 py-2 rounded-md bg-green-600 text-white text-sm hover:bg-green-700"
                        >
                            Save
                        </button>
                    </div>
                </div>
            )}

            {/* TABLE */}
            <div className="bg-white rounded-xl shadow border overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            <th className="px-6 py-3 text-left">#</th>
                            <th className="px-6 py-3 text-left">Category</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {categories.map((cat, i) => (
                            <tr key={cat._id} className="border-t">
                                <td className="px-6 py-4">{i + 1}</td>

                                <td className="px-6 py-4">
                                    {editId === cat._id ? (
                                        <input
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            className="border rounded-md px-3 py-1"
                                        />
                                    ) : (
                                        <span className="font-medium text-gray-700">
                                            {cat.name}
                                        </span>
                                    )}
                                </td>

                                <td className="px-6 py-4 text-right space-x-2">
                                    {editId === cat._id ? (
                                        <button
                                            onClick={handleUpdate}
                                            className="px-4 py-1.5 rounded-md bg-blue-600 text-white text-sm"
                                        >
                                            Save
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => {
                                                setEditId(cat._id);
                                                setEditValue(cat.name);
                                            }}
                                            className="px-4 py-1.5 rounded-md bg-blue-100 text-blue-600 text-sm"
                                        >
                                            Edit
                                        </button>
                                    )}

                                    <button
                                        onClick={() => handleDelete(cat._id)}
                                        className="px-4 py-1.5 rounded-md bg-red-100 text-red-600 text-sm"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {categories.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        No categories available
                    </div>
                )}
            </div>
        </div>
    );
}
