import React from 'react';

const VacaturePage: React.FC = () => {
  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative">
        <div className="h-48 sm:h-64 lg:h-96 bg-cover bg-center bg-no-repeat" 
             style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://i.imgur.com/FbVXWS0.jpg')"}}>
          <div className="flex items-center justify-center h-full text-center px-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#bc9c22] font-aprila">Vacatures</h1>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Team Image Section */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="lg:order-2">
              <img 
                src="https://i.imgur.com/KtMagoh.jpg" 
                alt="Brasserie team in de keuken" 
                className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg shadow-2xl"
              />
            </div>
            <div className="lg:order-1 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#bc9c22] mb-6 font-aprila">
                Word onderdeel van Brasserie Berns
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed px-2 sm:px-0 font-breul">
                Bij Brasserie Berns draait alles om culinaire passie, gastvrijheid en het creëren van 
                onvergetelijke ervaringen. Word onderdeel van een team dat elke dag het verschil maakt 
                in de historische binnenstadt van Delft.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#bc9c22] mb-8 font-aprila">
              Wij zoeken passie voor brasserie cultuur
            </h2>
            <div className="w-16 h-px bg-[#bc9c22] mx-auto mb-8"></div>
          </div>
          
          <div className="bg-black p-8 sm:p-12 mb-12 border border-[#bc9c22]">
            <div className="text-center mb-8">
             <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#bc9c22] mb-6 font-aprila">
                Ben jij onze nieuwe collega?
              </h3>
            </div>
            
           <div className="space-y-6 text-base sm:text-lg leading-relaxed px-2 sm:px-0 font-breul">
              <p>
                Heb jij passie voor de brasserie cultuur, oog voor kwaliteit, en veel energie? 
                Ben je minimaal 2-3 dagen per week beschikbaar en wil je werken in een omgeving 
                waar gastvrijheid en culinaire excellentie centraal staan?
              </p>
              
              <p className="text-[#bc9c22] text-xl sm:text-2xl font-light text-center py-4 font-aprila">
                Dan zoeken we jou voor ons team!
              </p>
            </div>
          </div>
        </section>


        {/* What We Offer */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
         <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#bc9c22] mb-8 text-center font-aprila">
            Wat Brasserie Berns jou biedt
          </h3>
          
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
           <div className="bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22] mx-2 sm:mx-0">
             <h4 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Historische locatie</h4>
             <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Werk in het hart van Delft, in een authentieke brasserie met een rijke geschiedenis 
                en unieke sfeer.
              </p>
            </div>
            
           <div className="bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22] mx-2 sm:mx-0">
             <h4 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Hecht team</h4>
             <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Werk samen met gepassioneerde collega's in een omgeving waar iedereen wordt 
                gewaardeerd en kan groeien.
              </p>
            </div>
            
           <div className="bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22] mx-2 sm:mx-0">
             <h4 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Flexibele uren</h4>
             <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Werkschema's die aansluiten bij jouw leven, met mogelijkheden voor zowel 
                studenten als ervaren professionals.
              </p>
            </div>
            
           <div className="bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22] mx-2 sm:mx-0">
             <h4 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Culinaire ontwikkeling</h4>
             <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Leer van ervaren chefs en ontwikkel jezelf in de klassieke brasserie keuken 
                en gastvrijheid.
              </p>
            </div>
          </div>
        </section>

        {/* What We Look For */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="w-16 h-px bg-[#bc9c22] mx-auto mb-12"></div>
         <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#bc9c22] mb-8 text-center font-aprila">
            Wat wij zoeken in onze nieuwe collega
          </h3>
          
         <div className="bg-black p-6 sm:p-8 lg:p-12 border border-[#bc9c22] mx-2 sm:mx-0">
           <ul className="space-y-4 text-base sm:text-lg font-breul">
              <li className="flex items-start">
                <span className="text-[#bc9c22] mr-3 mt-1">•</span>
                <span>Passie voor de brasserie cultuur en Franse keuken</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#bc9c22] mr-3 mt-1">•</span>
                <span>Liefde voor gastvrijheid en oog voor detail</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#bc9c22] mr-3 mt-1">•</span>
                <span>Beschikbaarheid van minimaal 2-3 dagen per week</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#bc9c22] mr-3 mt-1">•</span>
                <span>Bereidheid om te leren en te groeien</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#bc9c22] mr-3 mt-1">•</span>
                <span>Teamspeler met eigen initiatief</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#bc9c22] mr-3 mt-1">•</span>
                <span>Respect voor kwaliteit en traditie</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Brasserie Culture */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="w-16 h-px bg-[#bc9c22] mx-auto mb-12"></div>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
             <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#bc9c22] mb-6 font-aprila">
                Onze brasserie cultuur
              </h3>
             <div className="space-y-4 text-base sm:text-lg leading-relaxed px-2 sm:px-0 font-breul">
                <p>
                  Bij Brasserie Berns werk je in een omgeving waar klassieke Franse 
                  brasserie tradities worden geëerd en voortgezet.
                </p>
                <p>
                  Van onze beroemde steak tartaar tot de perfecte omelet - elk gerecht 
                  wordt bereid met respect voor de traditie en oog voor kwaliteit.
                </p>
                <p>
                  Als teamlid draag je bij aan het behouden van deze authentieke 
                  brasserie ervaring in het hart van Delft.
                </p>
              </div>
            </div>
            
            <div>
              <img 
                src="https://i.imgur.com/1tsYgGX.jpg" 
                alt="Klassieke brasserie setting" 
                className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
         <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#bc9c22] mb-8 font-aprila">
            Klaar om onderdeel te worden van ons team?
          </h3>
         <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto px-2 sm:px-0 font-breul">
            Stuur ons een motivatiebrief waarin je vertelt waarom je bij Brasserie Berns wilt werken 
            en wat jouw passie is voor de horeca en brasserie cultuur.
          </p>
         <a href="mailto:Brasserie.Berns@gmail.com" className="border-2 border-[#bc9c22] text-[#bc9c22] hover:bg-[#bc9c22] hover:text-black px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-normal hover:font-medium transition-all duration-200 tracking-wide inline-block font-breul">
            Solliciteer bij Brasserie Berns
          </a>
        </section>
      </div>
    </div>
  );
};

export default VacaturePage;