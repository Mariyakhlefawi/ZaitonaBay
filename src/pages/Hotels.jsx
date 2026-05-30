import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Hotels() {
  const hotels = [
    {
      name: "InterContinental Phoenicia",
      image: "/image/hotel1.avif",
      description:
        "InterContinental Phoenicia is one of the famous hotels near Zaitunay Bay. It has luxury rooms, restaurants, a spa, and a swimming pool.",
      rating: "4.5",
    },
    {
      name: "Ramada Downtown",
      image: "/image/hotel2.png",
      description:
        "Ramada Downtown is close to Zaitunay Bay and many places in Beirut. It offers comfortable rooms and good service.",
      rating: "4",
    },
    {
      name: "Radisson Blu Martinez",
      image: "/image/hotel3.webp",
      description:
        "Radisson Blu Martinez is a comfortable hotel in Beirut. It has modern rooms, restaurants, a fitness center, and a spa.",
      rating: "4.3",
    },
    {
      name: "Beverly Hotel",
      image: "/image/hotel4.jpg",
      description:
        "Beverly Hotel is a nice hotel in Beirut. It is a little farther from Zaitunay Bay, but it is still easy to reach.",
      rating: "4",
    },
    {
      name: "The Key Aparthotel",
      image: "/image/hotel5.jpg",
      description:
        "The Key Aparthotel is a good place for families and long stays. It has apartment-style rooms, a fitness center, and dining services.",
      rating: "4",
    },
    {
      name: "Gefinor Rotana",
      image: "/image/hotel6.jpg",
      description:
        "Gefinor Rotana is a modern hotel in Beirut. It has restaurants, a fitness center, and a rooftop pool.",
      rating: "4.4",
    },
  ];

  return (
    <div className="bg-white text-[#222]">
      <section
        className="relative min-h-[75vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/image/hotelhomepage.png')" }}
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

      <section className="mx-auto flex max-w-[1200px] flex-wrap justify-center">
        {hotels.map((hotel) => (
          <div
            key={hotel.name}
            className="m-5 w-[300px] overflow-hidden bg-white text-center shadow-[0_0_10px_black]"
          >
            <img
              src={hotel.image}
              alt={hotel.name}
              className="h-56 w-full object-cover"
            />

            <div className="p-4 text-center">
              <h2 className="mb-3 text-2xl font-bold">{hotel.name}</h2>

              <p className="leading-relaxed">{hotel.description}</p>

              <div className="mt-4 text-[22px] text-yellow-400">
                <span>Rating: {hotel.rating} ★★★★☆</span>
              </div>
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