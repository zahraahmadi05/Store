import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Container from "../../components/container/Container";
import Button from "../../components/button/Button";
import { getProduct } from "../../services/api";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";

function Product() {
  const params = useParams();
  const [product, setProduct] = useState(null);

  const { cartItems } = useShoppingCartContext();

  useEffect(() => {
    getProduct(params.id).then((result) => {
      setProduct(result);
    });
  }, []);

  if (!product)
    return (
      <p className="text-center mt-8 text-red-600 font-bold text-2xl">
        Loading...
      </p>
    );

  return (
    <Container>
      <div className="grid grid-cols-12 shadow mt-8 rounded-2xl">
        <div className="col-span-10 text-right p-4 font-medium text-xl">
          <h1 className="text-orange-600">{product.title}</h1>
          <p className="mt-4 text-olive-700">قیمت: ${product.price}</p>
          <p className="mt-4 text-indigo-600">{product.description}</p>
          <p className="mt-4 text-emerald-700">امتیاز: {product.rating.rate}</p>
        </div>

        <div className="col-span-2 p-2">
          <img
            className="rounded-2xl h-80 w-full object-contain"
            src={product.image}
            alt={product.title}
          />
          <Button variant="primary" onClick={() => alert("Hi")}>
            Add to cart
          </Button>
        </div>
      </div>
    </Container>
  );
}

export default Product;
