
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await fetch(
          "https://zaitonabay-production.up.railway.app/api/places/category/hotel"
        );

        if (!response.ok) {
          throw new Error("Failed to load hotels");
        }

        const data = await response.json();
        setHotels(Array.isArray(data) ? data : data.places || []);
      } catch (err) {
        setError("Could not load hotels. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  return (
    <div className="bg-white text-[#222]">
      <section
        className="relative min-h-[75vh] bg-cover bg-center bg-no-repeat"
       style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/image/hotelhomepage.png)` }}
      >
        <div className="absolute inset-0 bg-black/25"></div>

        <Navbar />

        <div className="relative z-10 flex min-h-[calc(75vh-100px)] items-center justify-center px-5 text-center">
          <h1 className="text-[100px] font-bold tracking-wider text-white opacity-70 max-lg:text-[70px] max-sm:text-[42px]">
            HOTELS
          </h1>
        </div>
      </section>

      <section className="px-5 pb-5 pt-10 text-center">
        <h2 className="mb-3 text-3xl font-bold max-sm:text-xl">
          Hotels In Zaitunay Bay
        </h2>

        <h1 className="mb-8 text-4xl italic overline max-sm:text-2xl">
          Top Famous Hotels
        </h1>
      </section>

      {loading && (
        <p className="py-10 text-center">Loading hotels...</p>
      )}

      {error && (
        <p className="py-10 text-center text-red-600">{error}</p>
      )}

      {!loading && !error && hotels.length === 0 && (
        <p className="py-10 text-center">No hotels available yet.</p>
      )}

      <section className="mx-auto flex max-w-[1200px] flex-wrap justify-center">
        {hotels.map((hotel) => (
          <div
            key={hotel.id}
            className="m-5 w-[300px] overflow-hidden bg-white text-center shadow-[0_0_10px_black]"
          >
            <img
              src={hotel.image || "`${process.env.PUBLIC_URL}/image/hotelabout.png`"}
              alt={hotel.name}
              className="h-56 w-full object-cover"
            />

            <div className="p-4 text-center">
              <h2 className="mb-3 text-2xl font-bold">{hotel.name}</h2>

              <p className="leading-relaxed">{hotel.description}</p>

              <p className="mt-4 text-sm text-gray-600">
                {hotel.location}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="px-3 py-8 text-center">
        <h1 className="p-1 text-3xl font-bold">Summon The Traveller!</h1>

        <h3 className="p-1 text-xl max-sm:text-base">
          Discover different hotels in Lebanon
        </h3>

        <h3 className="p-1 text-xl max-sm:text-base">
          with comfort, luxury, and beautiful views.
        </h3>
      </section>

      <Footer />
    </div>
  );
}

export default Hotels;
