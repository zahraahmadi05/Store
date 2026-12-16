import React, { useEffect, useState } from "react";
import ProductItem from "../../components/productitem/ProductItem";
import Container from "../../components/container/Container";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/api";

function Store() {
  const [products, setProduct] = useState([]);

  useEffect(() => {
    getProducts().then((result) => {
      setProduct(result);
    });
  }, []);

  return (
    <div>
      <Container>
        <h1 className="text-right mt-5">جدیدترین محصولات</h1>

        <div className="grid grid-cols-4 gap-4 mt-4">
          {products.map((product) => (
            <Link key={product.id} to={`/product/${1}`}>
              <ProductItem />
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Store;
