import { Modal, Button, Badge } from "react-bootstrap";

export default function ProductDetails({ product, onClose }) {
  return (
    <Modal show={true} onHide={onClose} centered size="md">
      <Modal.Header closeButton>
        <Modal.Title className="fw-semibold">Product Details</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* Row 1: Product Name and Rate */}
        <div className="row mb-3">
          <div className="col-6">
            <small className="text-muted d-block">Product Name</small>
            <h6 className="mt-1 fw-semibold">{product.name}</h6>
          </div>
          <div className="col-6 text-end">
            <small className="text-muted d-block">Rate</small>
            <h6 className="mt-1 fw-semibold text-success">
              ${Number(product.rate).toFixed(2)}
            </h6>
          </div>
        </div>

        {/* Row 2: Department and Manufacture Date */}
        <div className="row mb-3">
          <div className="col-6">
            <small className="text-muted d-block">Department</small>
            <Badge bg="secondary" className="mt-1">
              {product.department}
            </Badge>
          </div>
          <div className="col-6 text-end">
            <small className="text-muted d-block">Manufacture Date</small>
            <div className="mt-1">{product.date}</div>
          </div>
        </div>

        {/* Row 3: Status */}
        <div className="mb-3">
          <small className="text-muted d-block">Status</small>
          {product.active === "Active" ? (
            <Badge bg="success" className="mt-1">
              ✓ Active
            </Badge>
          ) : (
            <Badge bg="danger" className="mt-1">
              ✗ Inactive
            </Badge>
          )}
        </div>

        {/* Row 4: Notes */}
        <div>
          <small className="text-muted d-block mb-1">Notes</small>
          <div className="form-control bg-light border">
            {product.note || "No additional notes"}
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="primary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}


