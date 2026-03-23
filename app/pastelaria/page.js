import Image from "next/image";
import styles from "./pastelaria.module.css";
import pastelCarne from "./images/pastel-carne.png";

function Pastel({ tipo, preco }) {
  const imageAlt = `Pastel de ${tipo}`;

  return (
    <div className={styles.card}>
      <h2 className={tipo === "Pizza" ? styles.strikethrough : ""}>
        {tipo}
      </h2>

      <Image
        src={pastelCarne}
        alt={imageAlt}
        width={100}
        height={100}
        className={tipo === "Pizza" ? styles.pizzaImageGrayscale : ""}
      />

      <p>{preco}</p>
    </div>
  );
}

export default function Pastelaria() {
  const produtos = [
    { tipo: "Carne", preco: "R$: 10,00" },
    { tipo: "Pizza", preco: "R$: 10,00" },
    { tipo: "Carne", preco: "R$: 10,00" },
    { tipo: "Pizza", preco: "R$: 10,00" },
    { tipo: "Carne", preco: "R$: 10,00" },
    { tipo: "Pizza", preco: "R$: 10,00" },
    { tipo: "Carne", preco: "R$: 10,00" },
    { tipo: "Pizza", preco: "R$: 10,00" },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Pastelaria</h1>
      </div>

      <div className={styles.grid}>
        {produtos.map((item, index) => (
          <Pastel key={index} tipo={item.tipo} preco={item.preco} />
        ))}
      </div>
    </div>
  );
}