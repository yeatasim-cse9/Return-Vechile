import HeroSection from "../components/HeroSection";
import SearchForm from "../components/SearchForm";
import FeaturedRides from "../components/FeaturedRides";

const Homepage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background */}
      <HeroSection />

      {/* Featured Rides Section */}
      <FeaturedRides />

      {/* Call to Action Section */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Become a Driver Partner
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of drivers earning money by sharing rides. Sign up
            today and start earning with your vehicle.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
            Sign Up as Driver
          </button>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
