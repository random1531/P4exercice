import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import "../../app/styles.css"

export default function RestaurantCard({ name, location, picture,linkName }) {
    return <Link href={`/restaurant/${linkName}`}>

        <div className="RestaurantCard">
            <img src={picture} alt="Oh My Food" />
            <div className="restaurantInfo">
                <h2>{name}</h2>
                <span>{location}</span>
                <FontAwesomeIcon icon={faHeart} className='icons' />

            </div>
        </div>
    </Link>
}
