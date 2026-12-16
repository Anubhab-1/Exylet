import { RestaurantChefsSelection } from "@/components/demos/restaurant/restaurant-chefs-selection";
import { RestaurantExperience } from "@/components/demos/restaurant/restaurant-experience";
import { RestaurantFooter } from "@/components/demos/restaurant/restaurant-footer";
import { RestaurantGallery } from "@/components/demos/restaurant/restaurant-gallery";
import { RestaurantHero } from "@/components/demos/restaurant/restaurant-hero";
import { RestaurantLocation } from "@/components/demos/restaurant/restaurant-location";
import { RestaurantMenu } from "@/components/demos/restaurant/restaurant-menu";
import { RestaurantNavbar } from "@/components/demos/restaurant/restaurant-navbar";
import { RestaurantReservations } from "@/components/demos/restaurant/restaurant-reservations";
import { RestaurantStory } from "@/components/demos/restaurant/restaurant-story";

export default function RestaurantDemoPage() {
  return (
    <>
      <RestaurantNavbar />
      <main className="flex-1">
        <RestaurantHero />
        <RestaurantStory />
        <RestaurantMenu />
        <RestaurantChefsSelection />
        <RestaurantExperience />
        <RestaurantGallery />
        <RestaurantReservations />
        <RestaurantLocation />
      </main>
      <RestaurantFooter />
    </>
  );
}
