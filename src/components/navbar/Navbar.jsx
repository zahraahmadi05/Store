import { Link } from "react-router-dom";
import Container from "../container/Container";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";
import Button from "../button/Button";

function Navbar() {
  const { cartQty, handleLogOut } = useShoppingCartContext();
  return (
    <Container>
      <div className="h-16 mt-8 px-6 bg-blue-100 shadow rounded-3xl flex items-center justify-between flex-row-reverse">
        <ul className="flex gap-4 text-lg font-medium text-emerald-800">
          <li>
            <Link to="/">خانه</Link>
          </li>
          <li>
            <Link to="/store">فروشگاه</Link>
          </li>
        </ul>

        <div className="flex text-lg font-medium text-gray-800">
          <Button onClick={handleLogOut} className="font-medium" to="/cart">
            Logout
          </Button>
          <Link to="/cart">
            <button className="cursor-pointer">
              <img src="src/assets/img/basket.svg" alt="" className="w-10" />
            </button>
            <span className="bg-red-600 text-white text-2xl font-medium rounded-full px-2">
              {cartQty !== 0 ? cartQty : ""}
            </span>
          </Link>
        </div>
      </div>
    </Container>
  );
}

export default Navbar;
