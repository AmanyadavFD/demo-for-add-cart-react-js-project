import React, { useContext, useEffect, useState } from "react";
import { Cart } from "../context/Context";
import ListGroup from "react-bootstrap/ListGroup";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Rating from "../components/Rating";
const CartPage = () => {
  const {
    state: { cart },
    dispatch,
  } = useContext(Cart);
  const [total, setTotal] = useState(0);
  useEffect(() => {
    setTotal(
      cart.reduce((acc, curr) => {
        const price = parseFloat(curr.price); // ensure number
        const qty = parseInt(curr.qty); // ensure number
        return acc + price * qty;
      }, 0)
    );
  }, [cart]);
  console.log(cart, "Shopping");
  return (
    <div className="home">
      <div className="productContainer">
        <ListGroup>
          {cart.length > 0 ? (
            cart.map((prod) => (
              <ListGroup.Item key={prod.id}>
                <Row>
                  <Col md={2}>
                    <Image src={prod.image} alt={prod.name} fluid rounded />
                  </Col>
                  <Col md={2}>{prod.name}</Col>
                  <Col md={2}>₹ {prod.price}</Col>
                  <Col md={2}>
                    <Rating rating={prod.ratings} />
                  </Col>
                  <Col md={2}>
                    <Form.Control
                      as="select"
                      value={prod.qty}
                      onChange={(e) =>
                        dispatch({
                          type: "CHANGE_QTY",
                          payload: {
                            userId: prod.userId,
                            qty: e.target.value,
                          },
                        })
                      }
                    >
                      {[...Array(prod.inStock).keys()].map((x) => (
                        <option key={x + 1}>{x + 1}</option>
                      ))}
                    </Form.Control>
                  </Col>
                  <Col md={2}>
                    <Button
                      type="button"
                      variant="light"
                      onClick={() =>
                        dispatch({
                          type: "REMOVE_FROM_CART",
                          payload: prod,
                        })
                      }
                    >
                      Remove
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))
          ) : (
            <p>Cart is Empty</p>
          )}
        </ListGroup>
      </div>
      <div className="filter summary">
        <span className="title">SubTotal: ({cart.length})</span>
        <span style={{ fontWeight: "700", fontSize: "20px" }}>
          Toatal:{total}{" "}
        </span>
      </div>
    </div>
  );
};

export default CartPage;
