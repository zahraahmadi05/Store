import { useEffect, useState } from "react";
import Button from "../button/Button";
import { getProduct } from "../../services/api";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";
import { Link } from "react-router-dom";

function CartItem({ id, qty }) {
  const [product, setProduct] = useState();

  const {
    handleIncreaseProductQty,
    handleDecreaseProductQty,
    handleRemoveProduct,
  } = useShoppingCartContext();

  useEffect(() => {
    getProduct(id).then((data) => {
      setProduct(data);
    });
  });

  return (
    <div className="flex flex-row-reverse border-b pb-2">
      <Link to={`/product/${id}`}>
        <img
          className="shrink rounded-2xl h-60 p-2 mt-5"
          src={product?.image}
        />
      </Link>
      <div className="mt-6 p-4 flex flex-col gap-4">
        <h3 className="text-right text-lg font-medium">{product?.title}</h3>

        <div className="flex items-center gap-2 justify-end">
          <Button onClick={() => handleRemoveProduct(id)} variant="remove">
            🗑
          </Button>
          <Button onClick={() => handleIncreaseProductQty(id)}>+</Button>
          <span className="text-xl font-mono">{qty}</span>
          <Button onClick={() => handleDecreaseProductQty(id)}>-</Button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
