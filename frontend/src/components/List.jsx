import Item from "./Item";

export default function List({ items, onDelete }) {
	return (
		<div className="grid">
			{items.map(item => (
				<Item key={item.id} data={item} onDelete={onDelete} />
			))}
		</div>
	);
}