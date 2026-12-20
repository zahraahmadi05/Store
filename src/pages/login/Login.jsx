import { useNavigate } from "react-router-dom";
import Button from "../../components/button/Button";
import Container from "../../components/container/Container";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";

function Login() {
  const { handleLogin } = useShoppingCartContext();

  const navigate = useNavigate();

  const onLogin = () => {
    handleLogin();
    navigate("/cart");
  };
  return (
    <div>
      <Container>
        <div className="bg-slate-200 p-12 rounded-2xl mt-10">
          <input
            type="text"
            placeholder="Username"
            className="text-2xl font-bold"
          />
          <input
            type="password"
            placeholder="Password"
            className="text-2xl font-bold ml-10"
          />
          <Button onClick={onLogin} className="text-xl mt-10">
            Login
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default Login;
