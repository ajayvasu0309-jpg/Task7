
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error:", error));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const saveProduct = async (e) => {
    e.preventDefault();

    const url = editId
      ? `http://localhost:5000/api/products/${editId}`
      : "http://localhost:5000/api/products";

    try {
      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          price: Number(price),
          stock: Number(stock),
        }),
      });

     const result = await response.text();

console.log("SERVER RESPONSE:", result);

let data;

try {
  data = JSON.parse(result);
} catch (error) {
  alert("Server HTML response varudhu. Browser Console check pannu.");
  return;
}

      if (!response.ok) {
        console.log("SAVE PRODUCT ERROR:", data);
        alert("Error: " + (data.message || "Unable to save product"));
        return;
      }

      alert(
        editId
          ? "Product Updated Successfully!"
          : "Product Added Successfully!"
      );

      setName("");
      setDescription("");
      setPrice("");
      setStock("");
      setEditId(null);

      fetchProducts();
    } catch (error) {
      console.log("FETCH ERROR:", error);
      alert("Connection Error: " + error.message);
    }
  };

  const editProduct = (product) => {
    setEditId(product.id);
    setName(product.name);
    setDescription(product.description || "");
    setPrice(product.price);
    setStock(product.stock);
  };
const deleteProduct = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this product?");

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/products/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Unable to delete product");
      return;
    }

    alert("Product Deleted Successfully!");
    fetchProducts();
  } catch (error) {
    alert("Delete Error: " + error.message);
  }
};
  const cancelEdit = () => {
    setEditId(null);
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>ShopKart Products</h1>

      <form onSubmit={saveProduct}>
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />

        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>

        {editId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <div>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid gray",
              padding: "20px",
              margin: "15px 0",
              borderRadius: "8px",
            }}
          >
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>Price: ₹{product.price}</p>
            <p>Stock: {product.stock}</p>

            <button onClick={() => editProduct(product)}>
              Edit Product
            </button>
            <button onClick={() => deleteProduct(product.id)}>
  Delete Product
</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
