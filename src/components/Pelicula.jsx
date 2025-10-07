import styles from "../styles/Pelicula.module.css";

export default function Pelicula({ imagen, titulo, genero, duracion, clasificacion }) {
  return (
    <div className={styles.card}>
      <img className={styles.poster} src={imagen} alt={titulo} />
      <h3>{titulo}</h3>
      <p>{genero}</p>
      <p>{duracion}</p>
      <p>{clasificacion}</p>
    </div>
  )
}
