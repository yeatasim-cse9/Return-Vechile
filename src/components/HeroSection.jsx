import SearchForm from "./SearchForm";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/src/assets/images/3644592.jpg')`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center text-white mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Your Journey, <span className="text-blue-400">Our Priority</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Book ambulances, cars, and trucks across Bangladesh. Safe, reliable,
            and affordable transportation at your fingertips.
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-4xl mx-auto">
          <SearchForm />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
