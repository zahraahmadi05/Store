import React from "react";
import Container from "../../components/container/Container";
import CartItem from "../../components/cartitem/CartItem";
import Button from "../../components/button/Button";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";

function Cart() {
  const { cartItems } = useShoppingCartContext();

  return (
    <div>
      <Container>
        <div>
          <CartItem />
          <CartItem />
          <CartItem />
          <CartItem />
        </div>

        <div className="text-right mt-4 p-4 text-lg font-medium text-cyan-600 bg-blue-100 rounded-2xl">
          <p>قیمت کل: $10000</p>
          <p>تخفیف شما: $3000</p>
          <p>قیمت نهایی: $7000</p>
        </div>
        <Button className="mt-4" variant="success">
          ثبت سفارش
        </Button>
      </Container>
    </div>
  );
}

export default Cart;
