import styles from "./ItemCounter.module.css";
import { useState } from "react";

interface Props {
	productName: string;
	quantity?: number;
}

export const ItemCounter = ({ productName, quantity = 0 }: Props) => {
	const [contador, setContador] = useState(quantity);
	const sumar = () => {
		setContador((p) => p + 1);
	};
	const restar = () => {
		setContador((p) => p - 1);
	};

	return (
		<section className={styles.itemRow}>
			<span className={styles.itemText}>{productName}</span>
			<button onClick={restar}>-</button>
			<span className={styles.itemQuantity}>{contador}</span>
			<button onClick={sumar}>+</button>
		</section>
	);
};
