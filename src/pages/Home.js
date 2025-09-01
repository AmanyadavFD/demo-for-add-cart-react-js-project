import React, { useContext } from "react";
import { Cart, CartState } from "../context/Context";
import SingleProductComp from "../components/SingleProductComp";
import Filter from "../components/Filter";

const Home = () => {
  const {
    state,
    dispatch,
    productState: { byStock, byFastDelivery, sort, byRating, searchQuery },
  } = useContext(Cart);
  // console.log(state);
  const transformProducts = () => {
    let sortedProducts = state.products;
    if (sort) {
      sortedProducts = sortedProducts.sort((a, b) =>
        sort === "lowToHigh" ? a.price - b.price : b.price - a.price
      );
    }

    if (!byStock) {
      sortedProducts = sortedProducts.filter((prod) => prod.inStock);
    }

    if (byFastDelivery) {
      sortedProducts = sortedProducts.filter((prod) => prod.fastDelivery);
    }

    if (byRating) {
      sortedProducts = sortedProducts.filter(
        (prod) => prod.ratings >= byRating
      );
    }

    if (searchQuery) {
      sortedProducts = sortedProducts.filter((prod) =>
        prod.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return sortedProducts;
  };
  return (
    <div className="mt-4 home">
      <Filter />
      <div className="productContainer">
        <div className="container">
          <div className="row">
            {state.products && state.products.length > 0 ? (
              transformProducts().map((product) => (
                <div className="col-md-4 mb-4">
                  <SingleProductComp product={product} key={product.userId} />
                </div>
              ))
            ) : (
              <div>No products found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
