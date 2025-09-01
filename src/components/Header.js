import React, { useContext } from "react";

import {
  Navbar,
  Nav,
  FormControl,
  Dropdown,
  Badge,
  NavDropdown,
  Container,
} from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Cart } from "../context/Context";
const Header = () => {
  const {
    state: { cart },
    dispatch,
    productState,
    productDispatch,
  } = useContext(Cart);
  return (
    <Navbar bg="dark" variant="dark" style={{ height: 80 }}>
      <Container>
        <Navbar.Brand>
          <Link to="/" style={{ textDecoration: "none", color: "white" }}>
            Shopping Cart
          </Link>
        </Navbar.Brand>

        <Navbar.Text className="search">
          <FormControl
            style={{ width: 500 }}
            placeholder="Search a product"
            value={productState.searchQuery}
            onChange={(e) => {
              productDispatch({
                type: "FILTER_BY_SEARCH",
                payload: e.target.value,
              });
            }}
          />
        </Navbar.Text>
        <Nav>
          <NavDropdown
            title={
              <div>
                <FaShoppingCart fontSize={"30px"} />{" "}
                <Badge bg="success">{cart.length}</Badge>
              </div>
            }
            id="navbarScrollingDropdown"
          >
            {cart.length > 0 ? (
              <>
                {cart.map((prod) => (
                  <NavDropdown.Item
                    key={prod.userId}
                    className="d-flex align-items-center"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      style={{
                        width: 50,
                        height: 50,
                        objectFit: "cover",
                        marginRight: 10,
                        borderRadius: 5,
                      }}
                    />
                  </NavDropdown.Item>
                ))}
                <NavDropdown.Divider />
                <NavDropdown.Item>
                  <Link to={"/cart"}>Go to Cart</Link>
                </NavDropdown.Item>
              </>
            ) : (
              <NavDropdown.Item>Cart is Empty</NavDropdown.Item>
            )}
          </NavDropdown>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;
