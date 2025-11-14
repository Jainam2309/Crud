// File: DeleteProductModal.jsx
import { Modal, Button } from "react-bootstrap";

export default function ProductDelete({ show, onClose, product, onConfirmDelete }) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton className="bg-danger text-white">
        <Modal.Title>Confirm Delete</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {product ? (
          <p>
            Are you sure you want to delete <b>{product.name}</b>?
          </p>
        ) : (
          <p>No product selected.</p>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirmDelete}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
