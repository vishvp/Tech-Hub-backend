import { useEffect, useState } from "react";

export default function Product() {
    const PRODUCT_API = "http://localhost:5000/api/products";
    const CATEGORY_API = "http://localhost:5000/api/categories";
    const BRAND_API = "http://localhost:5000/api/brands";

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);

    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        product_name: "",
        cat_id: "",
        brand_id: "",
        sku: "",
        cost_price: "",
        selling_price: "",
        current_stock: "",
        min_stock_level: "",
        description: "",
    });

    // 🔥 Fetch All Data
    const fetchData = async () => {
        const productRes = await fetch(PRODUCT_API);
        const categoryRes = await fetch(CATEGORY_API);
        const brandRes = await fetch(BRAND_API);

        const productData = await productRes.json();
        const categoryData = await categoryRes.json();
        const brandData = await brandRes.json();

        setProducts(productData.data);
        setCategories(categoryData.data);
        setBrands(brandData.data);
    };

    useEffect(() => {
        fetchData();
    }, []);

    // 🔹 Handle Input Change
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 🔹 Submit (Add / Update)
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                // UPDATE
                await fetch(`${PRODUCT_API}/${editId}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                });
            } else {
                // CREATE
                await fetch(PRODUCT_API, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                });
            }

            resetForm();
            fetchData();
        } catch (error) {
            console.error("Error saving product:", error);
        }
    };

    // 🔹 Edit Product
    const handleEdit = (product) => {
        setEditId(product._id);
        setFormData({
            product_name: product.product_name,
            cat_id: product.cat_id?._id || "",
            brand_id: product.brand_id?._id || "",
            sku: product.sku,
            cost_price: product.cost_price,
            selling_price: product.selling_price,
            current_stock: product.current_stock,
            min_stock_level: product.min_stock_level,
            description: product.description,
        });
    };

    // 🔹 Delete Product
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this product?")) return;

        await fetch(`${PRODUCT_API}/${id}`, {
            method: "DELETE",
        });

        fetchData();
    };

    const resetForm = () => {
        setEditId(null);
        setFormData({
            product_name: "",
            cat_id: "",
            brand_id: "",
            sku: "",
            cost_price: "",
            selling_price: "",
            current_stock: "",
            min_stock_level: "",
            description: "",
        });
    };

    return (
        <div className="max-w-7xl mx-auto space-y-6">

            <h1 className="text-2xl font-bold text-gray-800">
                Product Management
            </h1>

            {/* FORM */}
            <div className="bg-white p-6 rounded-xl shadow border">
                <h2 className="text-lg font-semibold mb-4">
                    {editId ? "Edit Product" : "Add Product"}
                </h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

                    <input
                        name="product_name"
                        placeholder="Product Name"
                        value={formData.product_name}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                        required
                    />

                    <input
                        name="sku"
                        placeholder="SKU"
                        value={formData.sku}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                        required
                    />

                    <select
                        name="cat_id"
                        value={formData.cat_id}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                        required
                    >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>

                    <select
                        name="brand_id"
                        value={formData.brand_id}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                        required
                    >
                        <option value="">Select Brand</option>
                        {brands.map((brand) => (
                            <option key={brand._id} value={brand._id}>
                                {brand.brand_name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        name="cost_price"
                        placeholder="Cost Price"
                        value={formData.cost_price}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                        required
                    />

                    <input
                        type="number"
                        name="selling_price"
                        placeholder="Selling Price"
                        value={formData.selling_price}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                        required
                    />

                    <input
                        type="number"
                        name="current_stock"
                        placeholder="Current Stock"
                        value={formData.current_stock}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                    />

                    <input
                        type="number"
                        name="min_stock_level"
                        placeholder="Min Stock Level"
                        value={formData.min_stock_level}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded col-span-2"
                    />

                    <div className="col-span-2 flex gap-3">
                        <button
                            type="submit"
                            className={`px-5 py-2 rounded text-white ${editId ? "bg-blue-600" : "bg-green-600"
                                }`}
                        >
                            {editId ? "Update Product" : "Add Product"}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-5 py-2 bg-gray-400 text-white rounded"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-xl shadow border overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left">#</th>
                            <th className="px-6 py-3 text-left">Product</th>
                            <th className="px-6 py-3 text-left">Category</th>
                            <th className="px-6 py-3 text-left">Brand</th>
                            <th className="px-6 py-3 text-left">Stock</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((p, i) => (
                            <tr key={p._id} className="border-t">
                                <td className="px-6 py-4">{i + 1}</td>
                                <td className="px-6 py-4">{p.product_name}</td>
                                <td className="px-6 py-4">{p.cat_id?.name}</td>
                                <td className="px-6 py-4">{p.brand_id?.brand_name}</td>
                                <td className="px-6 py-4">{p.current_stock}</td>

                                <td className="px-6 py-4 text-right space-x-2">
                                    <button
                                        onClick={() => handleEdit(p)}
                                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(p._id)}
                                        className="px-3 py-1 bg-red-100 text-red-600 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {products.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        No products available
                    </div>
                )}
            </div>
        </div>
    );
}
