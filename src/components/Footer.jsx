function Footer() {
  return (
    <footer className="w-full bg-black">
      <div className="w-full px-5 pb-5 pt-12">
        <div className="flex flex-wrap justify-center">
          <a href="https://facebook.com" className="m-2 rounded-full bg-white p-3 hover:border hover:border-white hover:bg-black">
            <i className="fa-brands fa-facebook text-2xl text-black hover:text-white"></i>
          </a>

          <a href="https://instagram.com" className="m-2 rounded-full bg-white p-3 hover:border hover:border-white hover:bg-black">
            <i className="fa-brands fa-instagram text-2xl text-black hover:text-white"></i>
          </a>

          <a href="https://twitter.com" className="m-2 rounded-full bg-white p-3 hover:border hover:border-white hover:bg-black">
            <i className="fa-brands fa-twitter text-2xl text-black hover:text-white"></i>
          </a>

          <a href="https://google.com" className="m-2 rounded-full bg-white p-3 hover:border hover:border-white hover:bg-black">
            <i className="fa-brands fa-google-plus text-2xl text-black hover:text-white"></i>
          </a>

          <a href="https://youtube.com" className="m-2 rounded-full bg-white p-3 hover:border hover:border-white hover:bg-black">
            <i className="fa-brands fa-youtube text-2xl text-black hover:text-white"></i>
          </a>
        </div>
      </div>

      <div className="bg-black p-5 text-center">
        <p className="text-base text-white max-sm:text-sm">
          Copyright &copy; 2026 | Designed by{" "}
          <span className="uppercase tracking-wider opacity-70">MARIYA</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;