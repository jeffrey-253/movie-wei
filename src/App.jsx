function App() {
  return (
    <div className="bg-gray-100 min-h-screen pb-20">

      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-4 bg-white shadow">
        <div className="nav-left">
          <img src="/assets/icons/abc_logo.png" alt="ABCineplex" className="h-8" />
        </div>

        <nav className="flex gap-6 text-sm">
          <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-black">
            <img src="/assets/icons/home_logo.svg" className="h-4" /> Home
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-black">
            <img src="/assets/icons/movies_logo.svg" className="h-4" /> Movies
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-black">
            <img src="/assets/icons/watchlists_logo.svg" className="h-4" /> Watchlists
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-black">
            <img src="/assets/icons/snacks_logo.svg" className="h-4" /> Snacks
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-black">
            <img src="/assets/icons/community_logo.svg" className="h-4" /> Community
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-black">
            <img src="/assets/icons/rewards_logo.svg" className="h-4" /> Rewards
          </a>
        </nav>
      </header>

      {/* Banner */}
      <section className="max-w-6xl mx-auto mt-6 overflow-hidden rounded-xl">
        <div className="flex gap-3">
          <img src="/assets/images/avatar3.webp" className="h-[280px] rounded-xl object-cover" />
          <img src="/assets/images/mother banners not video.jpg" className="h-[280px] rounded-xl object-cover" />
          <img src="/assets/images/stars wars.jpg" className="h-[280px] rounded-xl object-cover" />
        </div>
      </section>

      {/* Films */}
      <section className="max-w-6xl mx-auto mt-12">
        <p className="text-xs text-gray-500 mb-2">FILMS</p>

        <div className="flex gap-4 text-sm mb-6">
          <span className="font-semibold text-black cursor-pointer">NOW SCREENING</span>
          <span className="text-gray-400 cursor-pointer">COMING SOON</span>
        </div>

        <div className="flex gap-6 overflow-x-auto">
          {[
            { img: "/assets/images/cure.png", title: "CURE", info: "1h 51m · Japanese, Thai, English" },
            { img: "/assets/images/nobody_knows.png", title: "NOBODY KNOWS", info: "2h 21m · Japanese, Thai, English" },
            { img: "/assets/images/marty.png", title: "MARTY SUPREME", info: "2h 29m · English, Thai" },
          ].map((film) => (
            <div key={film.title} className="w-[220px] shrink-0">
              <img src={film.img} className="w-full h-[320px] object-cover rounded-xl" />
              <h4 className="mt-2 text-sm font-medium">{film.title}</h4>
              <p className="text-xs text-gray-400">{film.info}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
