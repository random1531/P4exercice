import MenuItem from "@/components/MenuItem/MenuItem";
import restaurantsData from "../../../data/restaurants.json";
import "../../styles.css";
import { use } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { notFound } from 'next/navigation'


async function fetchRestaurant(slug) {
    return restaurantsData.restaurants.find(r => r.slug === slug);
}

export default async function RestaurantPage({ params }) {
    const { slug } =  params
    const restaurant = await fetchRestaurant(slug)
    if (!restaurant) {
        notFound();
    } else {

        return (
            <div>

                <div className="heroImage">
                    <img className="image" src={restaurant.image} alt={restaurant.name} />

                </div>
                <div className="mainWrapper">
                    <div className="restaurantHeader" >
                        <h2 className="restaurantName">{restaurant.name}</h2>
                        <FontAwesomeIcon icon={faHeart} className="favoriteButton heartIcon" />
                        <i className=""></i>
                    </div>

                    <div className="contentWrapper">

                        <p className="sectionTitle">Entrées</p>

                        {restaurant.menu.entrées.map((item, index) => (
                            <MenuItem key={index} item={item} index={index} />
                        ))}
                        <p className="sectionTitle">Plats</p>

                        {restaurant.menu.plats.map((item, index) => (
                            <MenuItem key={index} item={item} index={index} />
                        ))}
                        <p className="sectionTitle" >Desserts</p>

                        {restaurant.menu.desserts.map((item, index) => (
                            <MenuItem key={index} item={item} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        )
    }

}