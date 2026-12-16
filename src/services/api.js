import axios from "axios";

const client = axios.create({
  baseURL: "http://localhost:8000",
});

async function getProducts() {
  const { data } = await client("/products");
  return data;
}

export default getProducts;
