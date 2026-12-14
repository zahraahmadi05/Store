import React from "react";
import { useParams } from "react-router-dom";
import Container from "../../components/container/Container";
import Button from "../../components/button/Button";

function Product() {
  const params = useParams();
  return (
    <div>
      <Container>
        <div className="h-96 grid grid-cols-12 shadow mt-8">
          <div className="col-span-10 rounded-2xl text-right p-4 font-medium">
            <h1>:عنوان محصول</h1>
            <div>
              <p className="mt-2">قیمت: $1000</p>
              <p className="mt-2">
                Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT
                💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE
                GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is
                THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌
                Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT
                💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE
                GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is
                THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌
                Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT
                💋🦌 Messi is THE GOAT 💋🦌 Messi is THE GOAT 💋🦌
              </p>
            </div>
          </div>

          <div className="bg-blue-200 col-span-2 rounded-lg">
            <img
              className="shrink rounded-2xl h-80 p-2 w-50"
              src="/src/assets/img/download (17).jpg"
              alt=""
            />

            <Button variant="primary" onClick={() => alert("Hi")}>
              Add to cart
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Product;
