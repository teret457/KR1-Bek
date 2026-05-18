export default function Item({ data, onDelete }) {
	return (
		<div className="card">
			<h3>{data.name}</h3>
			<p>{data.description}</p>
			<div className="price">{data.price} ₽</div>
			<div className="stock">Осталось: {data.stock}</div>
			{onDelete && <button onClick={() => onDelete(data.id)}>Удалить</button>}
		</div>
	);
}