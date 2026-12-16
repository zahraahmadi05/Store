import React, { useEffect, useState } from "react";
import ProductItem from "../../components/productitem/ProductItem";
import Container from "../../components/container/Container";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/api";

function Store() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then((result) => {
      setProducts(result[0]);
    });
  }, []);

  return (
    <div>
      <Container>
        <h1 className="text-right text-xl mt-5 bg-cyan-100 p-4 rounded-xl font-bold text-blue-800">
          جدیدترین محصولات
        </h1>

        <div className="grid grid-cols-4 gap-4 mt-4">
          {products.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`}>
              <ProductItem {...product} />
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Store;
