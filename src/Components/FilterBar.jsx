// FilterBar.jsx
import { Form, Button } from "react-bootstrap";

export default function FilterBar({
  searchTerm,
  setSearchTerm,
  departmentFilter,
  setDepartmentFilter,
  handleClear,
}) {
  return (
    <div className="d-flex align-items-center mb-3 gap-3 flex-wrap">
      <Form.Control
        type="text"
        placeholder="Search by name, department, rate, or notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)} // instant update
        style={{ flex: 1, minWidth: "250px" }}
      />

      <Form.Select
        value={departmentFilter}
        onChange={(e) => setDepartmentFilter(e.target.value)} // instant update
        style={{ width: "200px" }}
      >
        <option value="All">All Departments</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Home & Garden">Home & Garden</option>
        <option value="Sports">Sports</option>
        <option value="Books">Books</option>
        <option value="Beauty">Beauty</option>
        <option value="Automotive">Automotive</option>
        <option value="Food & Beverages">Food & Beverages</option>
      </Form.Select>

      <Button variant="outline-secondary" onClick={handleClear}>
        <i className="bi bi-arrow-counterclockwise"></i> Clear
      </Button>
    </div>
  );
}
