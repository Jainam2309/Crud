import { useState, useEffect } from "react";
import AddProductModel from "./AddProductModel";
import { EyeFill, PencilFill, TrashFill } from "react-bootstrap-icons";
import ProductDetails from "./ProductDetails";
import ProductUpadate from "./ProductUpdate";
import ProductDelete from "./ProductDelete";
import FilterBar from "./FilterBar";

export default function ProductPage() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Sample Product",
      rate: "29.99",
      department: "Electronics",
      active: "Active",
      date: "November 12, 2025",
      note: "This is a sample product",
    },
  ]);

  // 🔍 Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [filteredProducts, setFilteredProducts] = useState(products);

  // 🔄 Automatically filter when inputs change
  useEffect(() => {
    let result = products;

    if (searchTerm.trim() !== "") {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.department.toLowerCase().includes(lower) ||
          p.rate.toString().includes(lower) ||
          p.note.toLowerCase().includes(lower)
      );
    }

    if (departmentFilter !== "All") {
      result = result.filter((p) => p.department === departmentFilter);
    }

    setFilteredProducts(result);
  }, [searchTerm, departmentFilter, products]); // 👈 runs instantly when values change

  const handleClear = () => {
    setSearchTerm("");
    setDepartmentFilter("All");
    setFilteredProducts(products);
  };

  // 🔹 Product CRUD logic (same as before)
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [...prev, newProduct]);
  };

  const handleEditProduct = (product) => {
    setProductToEdit(product);
    setShowUpdateModal(true);
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    setProducts((prev) => prev.filter((p) => p.id !== productToDelete.id));
    setShowDeleteModal(false);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3 text-primary">Products</h2>

      {/* 🔍 Instant Filter Bar */}
      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        departmentFilter={departmentFilter}
        setDepartmentFilter={setDepartmentFilter}
        handleClear={handleClear}
      />

      <AddProductModel onAddProduct={handleAddProduct} />

      <table className="table table-bordered table-striped mt-4">
        <thead className="table-dark">
          <tr>
            <th>Product Name</th>
            <th>Rate</th>
            <th>Department</th>
            <th>Manufacture Date</th>
            <th>Active</th>
            <th>Note</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>${Number(p.rate).toFixed(2)}</td>
                <td>{p.department}</td>
                <td>{p.date}</td>
                <td>{p.active}</td>
                <td>{p.note}</td>
                <td className="text-center">
                  <button
                    className="btn btn-info btn-sm me-2"
                    onClick={() => setSelectedProduct(p)}
                  >
                    <EyeFill />
                  </button>

                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEditProduct(p)}
                  >
                    <PencilFill />
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteClick(p)}
                  >
                    <TrashFill />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {showUpdateModal && (
        <ProductUpadate
          show={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          productToEdit={productToEdit}
          onUpdateProduct={handleUpdateProduct}
        />
      )}

      <ProductDelete
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        product={productToDelete}
        onConfirmDelete={handleConfirmDelete}
      />
    </div>
  );
}
