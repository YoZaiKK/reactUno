import { ItemCounter } from "./shopping-cart/itemCounter";

interface ItemsInCart {
	productName: string;
	quantity: number;
}

const itemsInCart: ItemsInCart[] = [
	{ productName: "Super Smash", quantity: 0 },
	{ productName: "Nintendo Switch", quantity: 2 },
	{ productName: "Terraria", quantity: 3 },
];

export function FirstStepsApp() {
	return (
		<>
			<h1>Carrito de compras</h1>
			{itemsInCart.map(({ productName, quantity }) => (
				<ItemCounter
					key={productName}
					productName={productName}
					quantity={quantity}
				/>
			))}
		</>
	);
}
