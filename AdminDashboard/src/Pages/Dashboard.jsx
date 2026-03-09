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
  const { items: products, loading, error } = useSelector(
    (state) => state.product
  );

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
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl mb-4">Dashboard</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Add / Edit Form */}
      <div className="mb-4 p-4 border rounded">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="Device">Device</option>
          <option value="Clothes">Clothes</option>
        </select>
        <button
          onClick={handleAddOrUpdate}
          className="ml-2 bg-blue-500 text-white px-2 py-1 rounded"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* Products Table */}
      <table className="min-w-full border">
        <thead>
          <tr>
            <th className="border px-2">Name</th>
            <th className="border px-2">Image</th>
            <th className="border px-2">Price</th>
            <th className="border px-2">Category</th>
            <th className="border px-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td className="border px-2">{p.name}</td>
              <td className="border px-2">
                <img src={p.image} alt={p.name} width={50} />
              </td>
              <td className="border px-2">{p.price}</td>
              <td className="border px-2">{p.category}</td>
              <td className="border px-2 flex gap-2">
                <button
                  onClick={() => handleEdit(p)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;