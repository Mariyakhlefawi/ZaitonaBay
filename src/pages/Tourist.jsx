import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Tourist() {
  const places = [
    {
      name: "MusicHall Beirut",
      image: "/image/tourist1.png",
      description:
        "MusicHall Beirut is a famous entertainment place in Beirut. It offers live music shows and cultural events.",
      rating: "4.5",
    },
    {
      name: "Spa Phoenicia",
      image: "/image/tourist2.png",
      description:
        "Spa Phoenicia is a relaxing place in Beirut. Visitors can enjoy spa treatments and a calm atmosphere.",
      rating: "4.3",
    },
    {
      name: "Beirut Souks",
      image: "/image/tourist3.png",
      description:
        "Beirut Souks is a popular shopping area with shops, restaurants, and nice places to walk.",
      rating: "4.4",
    },
    {
      name: "The Garten",
      image: "/image/tourist4.jpg",
      description:
        "The Garten is a well-known nightlife place in Beirut with music, events, and a fun atmosphere.",
      rating: "4.2",
    },
    {
      name: "Mim Museum",
      image: "/image/tourist5.jpg",
      description:
        "Mim Museum is a private mineral and fossil museum. It is a good place for people who like science and nature.",
      rating: "4.0",
    },
    {
      name: "Nicolas Sursock Museum",
      image: "/image/tourist6.png",
      description:
        "Nicolas Sursock Museum is an art museum in Beirut. It is known for its beautiful building and art collections.",
      rating: "4.2",
    },
  ];

  return (
    <div className="bg-white text-[#222]">
      <section
        className="relative min-h-[75vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/image/touristhomepage.png')" }}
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

      <section className="mx-auto flex max-w-[1200px] flex-wrap justify-center">
        {places.map((place) => (
          <div
            key={place.name}
            className="m-5 w-[300px] overflow-hidden rounded-lg border border-black/10 bg-white/90 p-5 text-center shadow-[0_0_10px_rgb(8,1,1)]"
          >
            <img
              src={place.image}
              alt={place.name}
              className="mx-auto h-[200px] w-[250px] rounded-lg object-cover max-sm:w-full"
            />

            <div className="p-3 text-center">
              <h2 className="mb-3 text-2xl font-bold">{place.name}</h2>

              <p className="leading-relaxed">{place.description}</p>

              <div className="mt-4 flex justify-center text-xl text-yellow-400">
                <span>Rating: {place.rating} ★★★★☆</span>
              </div>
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