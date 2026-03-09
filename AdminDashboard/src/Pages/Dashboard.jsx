import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProduct,
  deleteProduct,
  updateProduct,
} from "../Redux/Reducer/Product";

const Dashboard = () => {
  const dispatch = useDispatch();

  const { items, loading, error } = useSelector((state) => state.product);

  const [form, setForm] = useState({
    name: "",
    image: "",
    price: "",
    category: "Device",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddOrUpdate = () => {
    if (editId) {
      dispatch(updateProduct({ id: editId, data: form }));
      setEditId(null);
      dispatch(fetchProducts());
    } else {
      dispatch(addProduct(form));
    }

    setForm({ name: "", image: "", price: "", category: "Device" });
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      image: product.image,
      price: product.price,
      category: product.category,
    });

    setEditId(product._id);
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
    dispatch(fetchProducts());
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-semibold mb-6">Dashboard</h1>

        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {/* Form Card */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">

          <h2 className="text-xl font-medium mb-4">
            {editId ? "Update Product" : "Add Product"}
          </h2>

          <div className="grid grid-cols-2 gap-4">

            <input
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Product Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Image URL"
              value={form.image}
              onChange={(e) =>
                setForm({ ...form, image: e.target.value })
              }
            />

            <input
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Price"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />

            <select
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            >
              <option value="Device">Device</option>
              <option value="Clothes">Clothes</option>
            </select>

          </div>

          <button
            onClick={handleAddOrUpdate}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            {editId ? "Update Product" : "Add Product"}
          </button>

        </div>

        {/* Products Table */}

        <div className="bg-white shadow rounded-lg overflow-hidden">

          <table className="w-full text-left">

            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Image</th>
                <th className="p-3">Price</th>
                <th className="p-3">Category</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>

              {items.map((p) => (
                <tr key={p._id} className="border-t">

                  <td className="p-3">{p.name}</td>

                  <td className="p-3">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  </td>

                  <td className="p-3">₹{p.price}</td>

                  <td className="p-3">{p.category}</td>

                  <td className="p-3 flex gap-2">

                    <button
                      onClick={() => handleEdit(p)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(p._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;