import React, { useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <Container style={{ paddingTop: "40px", paddingBottom: "40px" }}>
      <h2 className="text-center mb-5" style={{ fontWeight: "bold" }}>
        Current Products 🚀
      </h2>

      <Row className="g-4">
        {products.length > 0 ? (
          products.map((product) => (
            <Col key={product._id} xs={12} md={6} lg={4}>
              <ProductCard product={product} />
            </Col>
          ))
        ) : (
          <Col>
            <Card className="text-center p-4 border-0 bg-light">
              <Card.Text style={{ fontSize: "1.25rem", fontWeight: "bold", color: "#6c757d" }}>
                No products found 😢{" "}
                <Link to="/create" style={{ color: "#0d6efd", textDecoration: "underline" }}>
                  Create a product
                </Link>
              </Card.Text>
            </Card>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default HomePage;
