import React from 'react';

const HomePage: React.FC = () => {
  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative">
        <div className="h-[90vh] sm:h-screen bg-cover bg-center bg-no-repeat min-h-[600px] sm:min-h-[600px]" 
             style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://i.imgur.com/6GyLpYV.jpg')"}}>
          <div className="flex items-start justify-center h-full text-center px-4 sm:px-6 lg:px-8 pt-8 sm:pt-16 lg:pt-4">
            <div className="max-w-4xl mx-auto px-2 sm:px-0 mt-16 sm:mt-12 lg:mt-16">
              <div className="flex justify-center">
                <img 
                  src="https://i.imgur.com/j7jiNRZ.jpg" 
                  alt="Brasserie Berns" 
                 className="h-40 sm:h-36 md:h-40 lg:h-48 xl:h-52 w-auto mix-blend-screen"
                />
              </div>
              <p className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-[#bc9c22] max-w-3xl mx-auto leading-relaxed px-4 sm:px-4 font-aprila italic mt-8">
                In 't hart,<br />
                Van 't hart,<br />
                Naar 't hart<br />
                Van Delft …
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Main Introduction */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed mb-6 px-2 sm:px-0 font-breul">
              In het hart van Delft, waar sinds 1585 historie gemaakt en geschreven wordt, serveren wij "de" klassieke gerechten, die het verschil hebben gemaakt in verleden, heden en toekomst.
            </p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed mb-6 px-2 sm:px-0 font-breul">
              Niet om indruk te maken, maar om alles wat vroeger lekker was, in onze nieuwe brasserie, klassiek, lekker te laten zijn en voelen.
            </p>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed mb-6 px-2 sm:px-0 font-breul">
              Hier komen kwaliteit en een bruisende brasserie samen.<br />
              Voor wie wil genieten, en waarde hecht aan sfeer, kwaliteit en smaak.
            </p>
            <div className="w-16 h-px bg-[#bc9c22] mx-auto mt-12"></div>
          </div>
        </section>

        {/* What to Expect Section */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#bc9c22] mb-8 font-aprila">
              Wat u bij ons mag verwachten
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Brasserie Atmosphere */}
            <div className="text-center bg-black p-4 sm:p-6 lg:p-8 rounded-lg border border-[#bc9c22]">
              <div className="mb-6">
                <img 
                  src="https://i.imgur.com/YC0w4bK.jpg" 
                  alt="Bruisende brasserie sfeer" 
                  className="w-full h-32 sm:h-36 lg:h-40 object-cover rounded-lg mb-4 sm:mb-6"
                />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-light text-[#bc9c22] mb-4 font-aprila">
                Een bruisende brasserie
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 font-breul">
                Een bruisende brasserie met een open gastvrije sfeer.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 font-breul">
                Zorgvuldig gekozen muziek, wijnen, en spijzen.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Goede Illy koffie met vers gebak vanaf 11 uur verkrijgbaar.
              </p>
            </div>

            {/* Authentic Quality */}
            <div className="text-center bg-black p-4 sm:p-6 lg:p-8 rounded-lg border border-[#bc9c22]">
              <div className="mb-6">
                <img 
                  src="https://i.imgur.com/2zyUMA5.jpg" 
                  alt="Authentieke keuken" 
                  className="w-full h-32 sm:h-36 lg:h-40 object-cover rounded-lg mb-4 sm:mb-6"
                />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-light text-[#bc9c22] mb-4 font-aprila">
                Authentiek BB kwaliteits-keurmerk
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Van ons broodje kroket, salade niçoise, steak frites, profiteroles, alles klassiek lekker!
              </p>
            </div>

            {/* Wine Selection */}
            <div className="text-center bg-black p-4 sm:p-6 lg:p-8 rounded-lg border border-[#bc9c22]">
              <div className="mb-6">
                <img 
                  src="https://i.imgur.com/xs1fgiG.jpg" 
                  alt="Wijnselectie" 
                  className="w-full h-32 sm:h-36 lg:h-40 object-cover rounded-lg mb-4 sm:mb-6"
                />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-light text-[#bc9c22] mb-4 font-aprila">
                Wijnen die spreken
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 font-breul">
                Een zorgvuldig geselecteerde kaart met Europese elegantie en lokale verrassingen.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 font-breul">
                Wij geven een passend wijn advies.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Laat u verrassen door soepele borrel-wijnen en heerlijk getapte Brand fluitjes.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="w-16 h-px bg-[#bc9c22] mx-auto mb-16 sm:mb-20 lg:mb-24"></div>

        {/* Testimonials */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#bc9c22] mb-2 font-aprila">
              Gasten over Brasserie Berns
            </h2>
          </div>
          
          <div className="space-y-8 lg:space-y-12 max-w-4xl mx-auto">
            <div className="text-center border border-[#bc9c22] p-4 sm:p-6 lg:p-8 mx-2 sm:mx-0">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light italic mb-4 leading-relaxed font-breul">
                "Verfijnd zonder pretentie. Precies wat Delft nodig had."
              </p>
              <p className="text-sm sm:text-base text-gray-400 font-medium font-breul">— Mr. R.J. de Boer</p>
            </div>
            
            <div className="text-center border border-[#bc9c22] p-4 sm:p-6 lg:p-8 mx-2 sm:mx-0">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light italic mb-4 leading-relaxed font-breul">
                "Een plek waar je met een gerust hart gasten mee naartoe neemt."
              </p>
              <p className="text-sm sm:text-base text-gray-400 font-medium font-breul">— Prof. Dr. M. van Dijk, TU Delft</p>
            </div>
            
            <div className="text-center border border-[#bc9c22] p-4 sm:p-6 lg:p-8 mx-2 sm:mx-0">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light italic mb-4 leading-relaxed font-breul">
                "Ambiance, klasse, en bovenal: smaak."
              </p>
              <p className="text-sm sm:text-base text-gray-400 font-medium font-breul">— Els Vermeer, ondernemer in de binnenstad</p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="w-16 h-px bg-[#bc9c22] mx-auto mb-16 sm:mb-20 lg:mb-24"></div>

        {/* Reservation */}
        <section className="text-center">
          <div className="bg-black p-6 sm:p-8 lg:p-12 mx-2 sm:mx-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#bc9c22] mb-8 font-aprila">
            Kom, zie, proef en ontdek…
          </h2>
          <div className="max-w-3xl mx-auto mb-8 lg:mb-12">
            <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-6 px-2 sm:px-0 font-breul">
              Wij geloven dat klassieke, wijn en spijs-heerlijkheden, beginnen op de fijnste plek!
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#bc9c22] leading-relaxed mb-6 px-2 sm:px-0 font-aprila italic">
              In 't hart,<br />
              Van 't hart,<br />
              Naar 't hart<br />
              Van Delft …
            </h2>
            <div className="mb-8">
              <a href="tel:0158870079" className="border-2 border-[#bc9c22] text-[#bc9c22] hover:bg-[#bc9c22] hover:text-black px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-normal hover:font-medium transition-all duration-200 tracking-wide mb-4 inline-block font-breul">
                Reserveer uw tafel
              </a>
            </div>
          </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;