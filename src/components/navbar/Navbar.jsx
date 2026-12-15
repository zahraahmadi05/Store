import React from "react";
import { Link } from "react-router-dom";
import Container from "../container/Container";

function Navbar() {
  return (
    <Container>
      <div className="h-16 mt-8 px-6 border-b shadow rounded-3xl flex items-center justify-between flex-row-reverse">
        <ul className="flex gap-4 text-lg font-medium">
          <li>
            <Link to="/">خانه</Link>
          </li>
          <li>
            <Link to="/store">فروشگاه</Link>
          </li>
        </ul>

        <div className="text-lg font-medium">
          <Link to="/cart">
            <button className="cursor-pointer">سبد خرید</button>
          </Link>
        </div>
      </div>
    </Container>
  );
}

export default Navbar;
