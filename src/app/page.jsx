import Image from "next/image";
import styles from "./page.module.css";
import Steps from "@/components/Steps/Steps";
import RestaurantCard from "@/components/MenuItem/RestaurantCarad";
import restaurants from "../data/restaurants.json";


const data = restaurants;
console.log(data);
export default function Home() {
  return (
    <>
      <div className={styles.location}>
        <Image src="/icons/location.svg" alt="" width={16} height={16} />
        <span>Paris, Belleville</span>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Réservez le menu qui vous convient</h1>
          <p>Découvrez des restaurants d'exception, sélectionnés par nos soins.</p>
          <button className={styles.cta}>Explorer nos restaurants</button>
        </div>
      </section>

      <Steps />

      <section className={styles.restaurants}>
        <div className={styles.restaurantsContent}>
          <h2>Restaurants</h2>
          <div className={styles.restaurantGrid}>

          {restaurants.restaurants.map(element =>(
            <RestaurantCard
              key={element.name}
              name={element.name}
              picture={element.image}
              location={element.location}
              linkName={element.slug}
              />
          ))}
            
          </div>
        </div>
      </section>
    </>
  );
}
