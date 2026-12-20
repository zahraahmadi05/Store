import axios from "axios";

const client = axios.create({
  baseURL: "http://localhost:8000",
});

export async function getProducts() {
  const { data } = await client("/products");
  return data;
}

export async function getProduct(id) {
  const { data } = await client("/products");
  return data[0].find((p) => p.id === Number(id));
}

export async function login(username, password) {
  const { data } = await client({
    method: "POST",
    url: "/login",
    data: {
      username,
      password,
    },
  });
  return data;
}
