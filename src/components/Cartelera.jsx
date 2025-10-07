import Pelicula from "./Pelicula";
import styles from "../styles/Cartelera.module.css";

const peliculas = [
  {
    id: 1,
    titulo: "Duna: Parte Dos",
    genero: "Ciencia Ficción",
    duracion: "2h 46min",
    clasificacion: "PG-13",
    imagen: "https://m.media-amazon.com/images/S/pv-target-images/08d45a85913dc8fd951f9bc48c24b1722a36ecb825e6c32df6855655242038aa._SX1080_FMjpg_.jpg"
  },
  {
    id: 2,
    titulo: "Oppenheimer",
    genero: "Drama Histórico",
    duracion: "3h",
    clasificacion: "R",
    imagen: "https://images-cdn.ubuy.co.id/65196ebf0d720f63a01a639a-oppenheimer-2023-movie-premium-poster.jpg"
  },
  {
    id: 3,
    titulo: "Spider-Man: Across the Spider-Verse",
    genero: "Animación",
    duracion: "2h 20min",
    clasificacion: "PG",
    imagen: "https://www.infobae.com/new-resizer/kqscLCP_WtryPvDbDVD-9HG6Cog=/arc-anglerfish-arc2-prod-infobae/public/UN6NC7QUSNHHTFSRSNR4CB35EY.jpg"
  },
  {
    id: 4,
    titulo: "Barbie",
    genero: "Comedia",
    duracion: "1h 54min",
    clasificacion: "PG-13",
    imagen: "https://upload.wikimedia.org/wikipedia/en/0/0b/Barbie_2023_poster.jpg"
  },
  {
    id: 5,
    titulo: "The Bear (Serie)",
    genero: "Drama",
    duracion: "8 episodios",
    clasificacion: "TV-MA",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrJvnJxD1c549RZj8xAk6fKATmHmHp998pEg&s"
  }
];

export default function Cartelera() {
  return (
    <>
      <h2 className={styles.title}>Cartelera Cine</h2>
      <ul className={styles.list}>
        {peliculas.map((pelicula) => (
          <li key={pelicula.id}>
            <Pelicula {...pelicula} />
          </li>
        ))}
      </ul>
    </>
  )
}
