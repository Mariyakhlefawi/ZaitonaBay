
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Tourist() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const response = await fetch(
          "https://zaitonabay-production.up.railway.app/api/places/category/tourist"
        );

        if (!response.ok) {
          throw new Error("Failed to load tourist attractions");
        }

        const data = await response.json();
        setPlaces(Array.isArray(data) ? data : data.places || []);
      } catch (err) {
        setError("Could not load tourist attractions. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  return (
    <div className="bg-white text-[#222]">
      <section
        className="relative min-h-[75vh] bg-cover bg-center bg-no-repeat"
       style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/image/touristhomepage.png)` }}
      >
        <div className="absolute inset-0 bg-black/25"></div>

        <Navbar />

        <div className="relative z-10 flex min-h-[calc(75vh-100px)] items-center justify-center px-5 text-center">
          <h1 className="text-[80px] font-bold tracking-wider text-white opacity-70 max-lg:text-[60px] max-sm:text-[38px]">
            TOURIST ATTRACTIONS
          </h1>
        </div>
      </section>

      <section className="px-5 pb-5 pt-10 text-center">
        <h2 className="mb-3 text-3xl font-bold max-sm:text-xl">
          Tourist Attractions In Zaitunay Bay
        </h2>

        <h1 className="mb-8 text-4xl italic overline max-sm:text-2xl">
          Top Famous Tourist Attractions
        </h1>
      </section>

      {loading && (
        <p className="py-10 text-center">Loading tourist attractions...</p>
      )}

      {error && (
        <p className="py-10 text-center text-red-600">{error}</p>
      )}

      {!loading && !error && places.length === 0 && (
        <p className="py-10 text-center">
          No tourist attractions available yet.
        </p>
      )}

      <section className="mx-auto flex max-w-[1200px] flex-wrap justify-center">
        {places.map((place) => (
          <div
            key={place.id}
            className="m-5 w-[300px] overflow-hidden rounded-lg border border-black/10 bg-white/90 p-5 text-center shadow-[0_0_10px_rgb(8,1,1)]"
          >
            <img
            src={`${process.env.PUBLIC_URL}${place.image || "/image/tourist1.png"}`}
            alt={place.name}
            className="mx-auto h-[200px] w-[250px] rounded-lg object-cover max-sm:w-full"
            />

            <div className="p-3 text-center">
              <h2 className="mb-3 text-2xl font-bold">{place.name}</h2>

              <p className="leading-relaxed">{place.description}</p>

              <p className="mt-4 text-sm text-gray-600">
                {place.location}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="px-3 py-8 text-center">
        <h1 className="p-1 text-3xl font-bold">Summon The Traveller!</h1>

        <h3 className="p-1 text-xl max-sm:text-base">
          Discover beautiful places and attractions in Lebanon.
        </h3>

        <h3 className="p-1 text-xl max-sm:text-base">
          Enjoy history, culture, shopping, music, and city life.
        </h3>
      </section>

      <Footer />
    </div>
  );
}

export default Tourist;
