import axios from "axios";

const client = axios.create({
	baseURL: "http://localhost:3000/api"
});

export const api = {
	getProducts: async () => (await client.get("/products")).data,
	deleteProduct: async (id) => await client.delete(`/products/${id}`)
};