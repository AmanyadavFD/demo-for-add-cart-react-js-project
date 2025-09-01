import React, { useContext } from "react";
import Rating from "./Rating";
import { Cart } from "../context/Context";

const SingleProductComp = ({ product }) => {
  const {
    state: { cart },
    dispatch,
  } = useContext(Cart);

  return (
    <div>
      <div className="card h-100 shadow-sm">
        <img
          src={product.image}
          className="card-img-top p-3"
          alt={product.name}
          style={{ height: "250px", objectFit: "contain" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>
          <p> {product.fastDelivery ? "Fast Delivery" : "4 Day Delivery"}</p>
          {product.description && (
            <p className="card-text text-muted">
              {product.description.slice(0, 80)}...
            </p>
          )}
          <div className="mt-auto">
            <h6 className="text-primary">${product.price}</h6>
            <h4>
              Rating:
              {product.ratings && (
                <p className="mb-1">
                  {/* ⭐ {product.rating.rate || product.ratings} / 5 */}
                  <Rating rating={product.ratings} />
                </p>
              )}
            </h4>
          </div>
          <div className="d-flex">
            {cart.some((p) => p.userId === product.userId) ? (
              <button
                className="btn btn-danger w-100"
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FROM_CART",
                    payload: product,
                  })
                }
              >
                Remove from Cart
              </button>
            ) : (
              <button
                className="btn btn-primary w-100"
                disabled={!product.inStock}
                onClick={() =>
                  dispatch({
                    type: "ADD_TO_CART",
                    payload: product,
                  })
                }
              >
                {!product.inStock ? "Out Of Stack" : "Add To Cart"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductComp;

// fastDelivery: false
// ​​​
// image: "https://picsum.photos/seed/ftWRUPzid/3933/391"
// ​​​
// inStock: 0
// ​​​
// name: "Sleek Steel Pizza"
// ​​​
// price: "674.69"
// ​​​
// ratings: 4
// ​​​
// userId: "56d26442-9640-4d55-8e50-ef46cdd3e71a"
