import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="bg-[#f8f8f8] text-[#222]">

      {/* Hero Section */}
      <section
        className="relative min-h-[75vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "`url(${process.env.PUBLIC_URL}/image/heroabout.png)`" }}
      >
        <div className="absolute inset-0 bg-black/35"></div>

        <Navbar />

        <div className="relative z-10 flex min-h-[calc(75vh-90px)] items-center justify-center px-5 text-center">
          <h1 className="text-[70px] font-bold tracking-wider text-white opacity-50 max-md:text-[48px] max-sm:text-[34px]">
            ZAITUNAY BAY
          </h1>
        </div>
      </section>

      {/* About Title */}
      <section className="px-5 pb-5 pt-12 text-center">
        <p className="text-2xl font-bold max-sm:text-xl">ABOUT</p>
        <h2 className="mt-3 text-4xl italic overline max-sm:text-2xl">
          Zaitunay Bay
        </h2>
      </section>

      {/* First Content Section */}
      <section className="flex flex-wrap items-center justify-center gap-10 px-[8%] py-12">
        <div>
          <img
            src="`${process.env.PUBLIC_URL}/image/about1.png`"
            alt="Zaitunay Bay view"
            className="w-full max-w-[400px] rounded-lg shadow-lg"
          />
        </div>

        <div className="max-w-[500px]">
          <h2 className="mb-4 text-3xl font-bold max-sm:text-center max-sm:text-2xl">
            Zaitunay Bay
          </h2>

          <p className="mb-3 text-[17px] leading-relaxed max-sm:text-center max-sm:text-base">
            Zaitunay Bay is a beautiful waterfront destination in Beirut Marina.
            It is open to the public and offers a lively atmosphere for both
            Lebanese people and tourists.
          </p>

          <p className="mb-3 text-[17px] leading-relaxed max-sm:text-center max-sm:text-base">
            Visitors can enjoy restaurants, events, cultural festivals,
            concerts, exhibitions, and many other celebrations in one place.
          </p>
        </div>
      </section>

      {/* Second Content Section */}
      <section className="flex flex-row-reverse flex-wrap items-center justify-center gap-10 px-[8%] py-12">
        <div>
          <img
            src="`${process.env.PUBLIC_URL}/image/about2.png`"
            alt="Tourists at Zaitunay Bay"
            className="w-full max-w-[400px] rounded-lg shadow-lg"
          />
        </div>

        <div className="max-w-[500px]">
          <h2 className="mb-4 text-3xl font-bold max-sm:text-center max-sm:text-2xl">
            A Call for Tourists!
          </h2>

          <p className="mb-3 text-[17px] leading-relaxed max-sm:text-center max-sm:text-base">
            Discover the charm of Zaitunay Bay, a vibrant waterfront district in Beirut.
          </p>

          <p className="mb-3 text-[17px] leading-relaxed max-sm:text-center max-sm:text-base">
            Enjoy delicious food, amazing sea views, and a lively atmosphere with trendy cafés.
          </p>

          <p className="mb-3 text-[17px] leading-relaxed max-sm:text-center max-sm:text-base">
            It is a wonderful coastal experience in the heart of Lebanon’s capital city.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-5 py-12 text-center">
        <h2 className="mb-8 text-3xl font-bold max-sm:text-2xl">
          What unique features specialize Zaitunay Bay?
        </h2>

        <div className="flex flex-wrap justify-center gap-8">

          <Link
            to="/hotels"
            className="relative h-[180px] w-[180px] overflow-hidden rounded-full shadow-lg transition hover:scale-105 max-sm:h-[150px] max-sm:w-[150px]"
          >
            <img
              src="`${process.env.PUBLIC_URL}/image/hotelabout.png`"
              alt="Hotels"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded bg-black/50 px-3 py-1 text-white">
              Hotels
            </span>
          </Link>

          <Link
            to="/restaurants"
            className="relative h-[180px] w-[180px] overflow-hidden rounded-full shadow-lg transition hover:scale-105 max-sm:h-[150px] max-sm:w-[150px]"
          >
            <img
              src="`${process.env.PUBLIC_URL}/image/restabout.jpg`"
              alt="Restaurants"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded bg-black/50 px-3 py-1 text-white">
              Restaurants
            </span>
          </Link>

          <Link
            to="/tourist"
            className="relative h-[180px] w-[180px] overflow-hidden rounded-full shadow-lg transition hover:scale-105 max-sm:h-[150px] max-sm:w-[150px]"
          >
            <img
              src="`${process.env.PUBLIC_URL}/image/touristabout.png`"
              alt="Tourist Attractions"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded bg-black/50 px-3 py-1 text-white">
              Tourist Attractions
            </span>
          </Link>

        </div>
      </section>

      {/* Final Text */}
      <section className="px-5 py-12 text-center">
        <h2 className="mb-4 text-3xl font-bold max-sm:text-2xl">
          Summon The Traveller!
        </h2>

        <p className="mx-auto max-w-[700px] text-lg leading-relaxed max-sm:text-base">
          Zaitunay Bay, nestled in Beirut, Lebanon, offers a vibrant waterfront
          experience for tourists seeking culinary delights and stunning sea views.
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default About;