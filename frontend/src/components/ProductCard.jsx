import React, { useState } from "react";
import { Card, Button, Modal, Form, Stack } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useProductStore } from "../store/product";

const ProductCard = ({ product }) => {
  const [updatedProduct, setUpdatedProduct] = useState(product);
  const [showModal, setShowModal] = useState(false);
  const { deleteProduct, updateProduct } = useProductStore();

  const handleDeleteProduct = async (pid) => {
    const { success, message } = await deleteProduct(pid);
    alert(message); // Replace with toast system if needed
  };

  const handleUpdateProduct = async (pid, updatedProduct) => {
    const { success, message } = await updateProduct(pid, updatedProduct);
    setShowModal(false);
    alert(success ? "Product updated successfully" : message); // Replace with toast system
  };

  return (
    <>
      <Card className="shadow-sm mb-4" style={{ transition: "all 0.3s" }}>
        <Card.Img variant="top" src={product.image} style={{ height: "200px", objectFit: "cover" }} />

        <Card.Body>
          <Card.Title>{product.name}</Card.Title>
          <Card.Text className="fw-bold">${product.price}</Card.Text>

          <Stack direction="horizontal" gap={2}>
            <Button variant="primary" onClick={() => setShowModal(true)}>
              <FaEdit />
            </Button>
            <Button variant="danger" onClick={() => handleDeleteProduct(product._id)}>
              <FaTrash />
            </Button>
          </Stack>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Product Name</Form.Label>
              <Form.Control
                type="text"
                value={updatedProduct.name}
                onChange={(e) => setUpdatedProduct({ ...updatedProduct, name: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                value={updatedProduct.price}
                onChange={(e) => setUpdatedProduct({ ...updatedProduct, price: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                value={updatedProduct.image}
                onChange={(e) => setUpdatedProduct({ ...updatedProduct, image: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => handleUpdateProduct(product._id, updatedProduct)}>
            Update
          </Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ProductCard;
