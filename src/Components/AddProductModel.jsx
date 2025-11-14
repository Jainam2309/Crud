import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';


function AddProductModel({onAddProduct}) {
  const [show, setShow] = useState(false);
  const [product,setProduct] = useState({
    name : "",
    rate : "",
    department : "",
    date : "",
    active : false,
    note : ""
  });
  

const handleChange  = (e) => {
    const {name,value,type,checked} = e.target;
    setProduct((prev) => ({
        ...prev,
        [name] : type === "checkbox" ? checked : value,
    }));
};

//Handle Add Product button click

const handleAddProduct = (e) => {
    e.preventDefault();

    const formattedDate = new Date(product.date).toLocaleDateString("en-US",{
      year : "numeric",
      month : "long",
      day : "numeric"
    })

    const productData = {
        ...product, 
        date : formattedDate,                        
        active : product.active  ? "Active" : "Inactive",
        id : Date.now(),
    };
    onAddProduct(productData);
    // console.log("New Product Details : ",productData);
    handleClose(); 
}

//Reset the form when modal closes

const resetForm = () => {
  setProduct({
    name : "",
     rate : "",
    department : "",
    date : "",
    active : false,
    note : ""
  });
};

  const handleClose = () => { setShow(false);
      resetForm();
  };

  const handleShow = () => { setShow(true); 
    resetForm();
  };
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
         Add New Product
      </Button>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>Add New Product</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <form className="p-2" onSubmit={handleAddProduct}>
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
                className="form-control"
                placeholder="Enter Rate"
                value={product.rate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Department</label>
              <select name="department" className="form-select"
              value={product.department} onChange={handleChange}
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
                placeholder="Enter additional notes (optional)"
                value={product.note}
                onChange={handleChange}
                rows="3"
              ></textarea>
            </div>
          </form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAddProduct}>
            Add Product
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddProductModel;