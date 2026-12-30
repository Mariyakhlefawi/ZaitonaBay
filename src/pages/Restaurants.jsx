
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch(
          "https://zaitonabay-production.up.railway.app/api/places/category/restaurant"
        );

        if (!response.ok) {
          throw new Error("Failed to load restaurants");
        }

        const data = await response.json();
        setRestaurants(Array.isArray(data) ? data : data.places || []);
      } catch (err) {
        setError("Could not load restaurants. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <div className="bg-[#f5f5f5] text-[#222]">
      <section
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/image/herores.png)` }}
      >
        <div className="absolute inset-0 bg-black/30"></div>

        <Navbar />

        <div className="relative z-10 flex min-h-screen items-center justify-center px-5 text-center">
          <h1 className="text-[80px] font-bold tracking-[3px] text-white opacity-80 max-md:text-[48px] max-sm:text-[34px]">
            RESTAURANTS
          </h1>
        </div>
      </section>

      <section className="px-5 pb-5 pt-10 text-center">
        <h2 className="mb-3 text-3xl font-bold max-sm:text-xl">
          RESTAURANTS IN ZAITUNAY BAY
        </h2>

        <h1 className="mb-8 text-4xl italic overline max-sm:text-2xl">
          Famous Restaurants
        </h1>
      </section>

      {loading && (
        <p className="py-10 text-center">Loading restaurants...</p>
      )}

      {error && (
        <p className="py-10 text-center text-red-600">{error}</p>
      )}

      {!loading && !error && restaurants.length === 0 && (
        <p className="py-10 text-center">
          No restaurants available yet.
        </p>
      )}

      <section className="mx-auto mb-10 flex w-[90%] max-w-[1200px] flex-wrap justify-center gap-6">
        {restaurants.map((restaurant) => (
          <div
            key={restaurant.id}
            className="w-[30%] min-w-[280px] overflow-hidden rounded-lg bg-white shadow-lg max-md:w-[45%] max-sm:w-full"
          >
           <img
          src={`${process.env.PUBLIC_URL}${restaurant.image || "/image/res1.jpg"}`}
          alt={restaurant.name}
          className="h-[220px] w-full object-cover max-sm:h-[200px]"
          />

            <div className="p-4 text-center">
              <h2 className="mb-3 text-2xl font-bold max-sm:text-xl">
                {restaurant.name}
              </h2>

              <p className="text-base leading-relaxed max-sm:text-[15px]">
                {restaurant.description}
              </p>

              <p className="mt-4 text-sm text-gray-600">
                {restaurant.location}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="px-3 pb-10 pt-5 text-center">
        <h1 className="p-1 text-3xl font-bold">Summon The Traveller!</h1>
        <h3 className="p-1 text-xl max-sm:text-base">
          Experience a culinary journey by the Mediterranean
        </h3>
        <h3 className="p-1 text-xl max-sm:text-base">
          at Zaitunay Bay's array of restaurants
        </h3>
        <h3 className="p-1 text-xl max-sm:text-base">
          where every bite tells a story of Lebanese flavors.
        </h3>
      </section>

      <Footer />
    </div>
  );
}

export default Restaurants;
