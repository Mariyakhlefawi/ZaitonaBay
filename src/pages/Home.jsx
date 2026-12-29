import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="bg-black">
      <section
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/p/AF1QipP8vc1r7btvPOrlRFqQfnrvsh5sNYIIianj7Dli=s1360-w1360-h1020')",
        }}
      >
        <div className="absolute inset-0 bg-black/25"></div>

        <Navbar />

        <div className="relative z-10 flex min-h-[calc(100vh-100px)] items-center justify-center px-5 text-center max-sm:min-h-[calc(100vh-180px)]">
          <h1 className="text-[110px] font-bold tracking-wider text-white opacity-70 max-lg:text-[70px] max-sm:text-[42px]">
            ZAITUNAY BAY
          </h1>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;