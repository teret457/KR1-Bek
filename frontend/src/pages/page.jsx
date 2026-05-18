import React, { useEffect, useState } from "react";
import { api } from "../api";
import List from "../components/List";
import "./page.scss";

export default function Page() {
	const [products, setProducts] = useState([]);

	useEffect(() => {
		load();
	}, []);

	const load = async () => {
		const data = await api.getProducts();
		setProducts(data);
	};

	const remove = async (id) => {
		await api.deleteProduct(id);
		setProducts(prev => prev.filter(p => p.id !== id));
	};

	return (
<div className="wrapper">
			<h1>Интернет-магазин</h1>
			<List items={products} onDelete={remove} />
		</div>
	);
}
