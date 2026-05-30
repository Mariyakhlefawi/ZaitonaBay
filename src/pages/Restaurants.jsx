import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Restaurants() {
  const restaurants = [
    {
      name: "Leila Restaurant",
      image: "/image/res1.jpg",
      description:
        "Leila Restaurant in Zaitunay Bay is known for authentic Lebanese food and a nice atmosphere.",
      rating: "4.3",
    },
    {
      name: "Zayt w Zaitar",
      image: "/image/res2.jpg",
      description:
        "Zayt w Zaitar offers Lebanese food in a beautiful waterfront place.",
      rating: "4.3",
    },
    {
      name: "Fattouh Restaurant",
      image: "/image/res3.jpg",
      description:
        "Fattouh Restaurant is known for fresh ingredients and traditional Lebanese dishes.",
      rating: "4.3",
    },
    {
      name: "Ahwet Zeitouna",
      image: "/image/res4.jpg",
      description:
        "Ahwet Zeitouna gives visitors a Lebanese dining experience near the sea.",
      rating: "4.3",
    },
    {
      name: "Babel Bay",
      image: "/image/res5.jpg",
      description:
        "Babel Bay offers modern Lebanese food with beautiful views of the bay.",
      rating: "4.4",
    },
    {
      name: "Bar Tartine",
      image: "/image/res6.jpg",
      description:
        "Bar Tartine offers Lebanese and international food in a lively setting.",
      rating: "4.4",
    },
  ];

  return (
    <div className="bg-[#f5f5f5] text-[#222]">

      <section
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/image/herores.png')" }}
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

      <section className="mx-auto mb-10 flex w-[90%] max-w-[1200px] flex-wrap justify-center gap-6">
        {restaurants.map((restaurant) => (
          <div
            key={restaurant.name}
            className="w-[30%] min-w-[280px] overflow-hidden rounded-lg bg-white shadow-lg max-md:w-[45%] max-sm:w-full"
          >
            <img
              src={restaurant.image}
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

              <div className="mt-4 flex flex-wrap justify-center gap-1 text-[22px] text-yellow-400">
                <span>Rating: {restaurant.rating}★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>☆</span>
              </div>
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