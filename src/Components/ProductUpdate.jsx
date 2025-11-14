// UpdateProductModel.jsx
import { useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";

function ProductUpadate({ show, onClose, productToEdit, onUpdateProduct }) {
  const [product, setProduct] = useState({
    name: "",
    rate: "",
    department: "",
    date: "",
    active: false,
    note: "",
  });

  // When productToEdit changes (when user clicks edit)
  useEffect(() => {
    if (productToEdit) {
      // Convert date format for input[type="date"]
      const rawDate = productToEdit.date
        ? new Date(productToEdit.date).toISOString().split("T")[0]
        : "";
      setProduct({
        id: productToEdit.id,
        name: productToEdit.name || "",
        rate: productToEdit.rate || "",
        department: productToEdit.department || "",
        date: rawDate,
        active:
          productToEdit.active === "Active" || productToEdit.active === true,
        note: productToEdit.note || "",
      });
    }
  }, [productToEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedData = {
      ...product,
      date: new Date(product.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      active: product.active ? "Active" : "Inactive",
    };

    onUpdateProduct(updatedData);
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>Update Product</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <form className="p-2" onSubmit={handleUpdate}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Product Name *</label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter Product Name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Rate *</label>
            <input
              type="number"
              name="rate"
              value={product.rate}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Department</label>
            <select
              name="department"
              className="form-select"
              value={product.department}
              onChange={handleChange}
            >
              <option value="">Select Department</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Home & Garden</option>
              <option>Sports</option>
              <option>Books</option>
              <option>Beauty</option>
              <option>Automotive</option>
              <option>Food & Beverages</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Manufacture Date *</label>
            <input
              type="date"
              name="date"
              value={product.date}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-check mb-3">
            <input
              type="checkbox"
              name="active"
              checked={product.active}
              onChange={handleChange}
              id="activecheck"
              className="form-check-input"
            />
            <label htmlFor="activecheck" className="form-check-label">
              Product is Active
            </label>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Note</label>
            <textarea
              name="note"
              className="form-control"
              value={product.note}
              onChange={handleChange}  
              rows="3"
            ></textarea>
          </div>
        </form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleUpdate}>
          Update Product
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ProductUpadate;
