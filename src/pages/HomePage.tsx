import { ChefHat, Clock, Users, Award } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: "url('/assets/mixedPlatter.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Exceptional Catering<br />
            <span className="text-red-600">For Every Occasion</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-6 sm:mb-8 leading-relaxed">
            Elevate your events with our exquisite culinary creations and impeccable service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('menu')}
              className="px-8 py-4 bg-red-600 text-white text-lg font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              View Our Menu
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-white text-black text-lg font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-4">
              Why Choose SkinnyChefs?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              We bring passion, expertise, and creativity to every event we cater
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center p-6 sm:p-8 rounded-xl bg-gray-50 hover:bg-red-50 transition-colors duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-red-600 text-white rounded-full mb-3 sm:mb-4">
                <ChefHat className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Expert Chefs</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Our experienced culinary team creates dishes that delight and impress
              </p>
            </div>

            <div className="text-center p-6 sm:p-8 rounded-xl bg-gray-50 hover:bg-red-50 transition-colors duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-red-600 text-white rounded-full mb-3 sm:mb-4">
                <Clock className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Timely Service</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Punctual delivery and setup ensures your event runs smoothly
              </p>
            </div>

            <div className="text-center p-6 sm:p-8 rounded-xl bg-gray-50 hover:bg-red-50 transition-colors duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-red-600 text-white rounded-full mb-3 sm:mb-4">
                <Users className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Any Size Event</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                From intimate gatherings to large celebrations, we've got you covered
              </p>
            </div>

            <div className="text-center p-6 sm:p-8 rounded-xl bg-gray-50 hover:bg-red-50 transition-colors duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-red-600 text-white rounded-full mb-3 sm:mb-4">
                <Award className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Quality Guaranteed</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Fresh ingredients and meticulous preparation in every dish
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
                Creating Memorable<br />
                <span className="text-red-600">Culinary Experiences</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-300 mb-4 sm:mb-6 leading-relaxed">
                At SkinnyChefs Catering, we believe that great food brings people together.
                Our team is dedicated to crafting exceptional menus that reflect your
                unique vision and exceed your expectations.
              </p>
              <p className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8 leading-relaxed">
                Whether you're planning a corporate event, wedding, birthday party, or
                any special celebration, we'll work with you to create a customized
                menu that perfectly suits your needs and budget.
              </p>
              <button
                onClick={() => onNavigate('menu')}
                className="px-8 py-4 bg-red-600 text-white text-lg font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Explore Our Menu
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <img
                src="/assets/beefRibsAndChicken.jpg"
                alt="Catering spread"
                className="rounded-lg h-40 sm:h-48 md:h-56 lg:h-64 w-full object-cover shadow-lg"
              />
              <img
                src="/assets/cateringPlatters.jpg"
                alt="Delicious platter"
                className="rounded-lg h-64 w-full object-cover shadow-lg mt-8"
              />
              <img
                src="/assets/mixedPlatter.jpg"
                alt="BBQ feast"
                className="rounded-lg h-40 sm:h-48 md:h-56 lg:h-64 w-full object-cover shadow-lg"
              />
              <img
                src="/assets/waiterCatering6.jpg"
                alt="Desserts"
                className="rounded-lg h-64 w-full object-cover shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
