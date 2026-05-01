import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative">
        <div className="h-48 sm:h-64 lg:h-96 bg-cover bg-center bg-no-repeat" 
             style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://i.imgur.com/Px9e9n6.jpg')"}}>
          <div className="flex items-center justify-center h-full text-center px-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#bc9c22] font-aprila">Contact</h1>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Visual Contact Section */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#bc9c22] mb-6 font-aprila">
                Wij verwelkomen u graag
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-6 font-breul">
                Of het nu gaat om een romantisch diner, een zakelijke bijeenkomst, 
                of een bijzondere viering - wij zorgen ervoor dat uw ervaring onvergetelijk wordt.
              </p>
              <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-breul">
                Ons team staat klaar om uw wensen waar te maken en u te voorzien 
                van de perfecte culinaire ervaring in de historische binnenstad van Delft.
              </p>
            </div>
            <div>
              <img 
                src="https://i.imgur.com/aF4f2sk.jpg" 
                alt="Gastvrije ontvangst" 
                className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#bc9c22] mb-8 font-aprila">
              Neem contact op
            </h2>
            <div className="w-16 h-px bg-[#bc9c22] mx-auto mb-8"></div>
            <p className="text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto font-breul">
              Voor reserveringen, vragen of speciale verzoeken staan wij graag voor u klaar.
            </p>
            <p className="text-base sm:text-lg leading-relaxed font-breul">
              <a href="mailto:Reserveren@brasserieberns.nl" className="text-[#bc9c22] hover:text-white transition-colors">
                Reserveren@brasserieberns.nl
              </a>
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Address */}
            <div className="text-center bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22]">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#bc9c22] text-black mb-6">
                <MapPin size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Adres</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Boterbrug 13<br />
                2611 CJ Delft<br />
                Nederland
              </p>
            </div>

            {/* Phone */}
            <div className="text-center bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22]">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#bc9c22] text-black mb-6">
                <Phone size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Telefoon</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                <a href="tel:0158870079" className="hover:text-[#bc9c22] transition-colors break-all">
                  015 887 0079
                </a>
              </p>
            </div>

            {/* Email */}
            <div className="text-center bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22]">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#bc9c22] text-black mb-6">
                <Mail size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Email</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul text-center">
                <a href="mailto:Brasserie.Berns@gmail.com" className="hover:text-[#bc9c22] transition-colors block text-center break-all">
                  Brasserie.Berns@gmail.com
                </a>
              </p>
            </div>

            {/* Hours */}
            <div className="text-center bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22]">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#bc9c22] text-black mb-6">
                <Clock size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Openingstijden</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-breul">
                Do - Zo: 11:00<br />
                Ma - Wo gesloten
              </p>
            </div>
          </div>
        </section>

        {/* Reservation Section */}
        <section className="mb-16 sm:mb-20 lg:mb-24">
          <div className="w-16 h-px bg-[#bc9c22] mx-auto mb-12"></div>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="bg-black p-6 sm:p-8 lg:p-12 border border-[#bc9c22] mx-2 sm:mx-0">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#bc9c22] mb-6 font-aprila">
                Reserveren
              </h3>
              <div className="space-y-4 text-base sm:text-lg leading-relaxed font-breul">
                <p>
                  Reserveren mag… liever langskomen? Van 11:00 uur bent u van harte welkom!
                </p>
                <p>
                  Voor groepen en/of partijen, boven 10 personen, graag persoonlijk contact.
                </p>
              </div>
            </div>
            
            <div className="bg-black p-6 sm:p-8 lg:p-12 border border-[#bc9c22] mx-2 sm:mx-0">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#bc9c22] mb-6 font-aprila">
                Speciale gelegenheden
              </h3>
              <div className="space-y-4 text-base sm:text-lg leading-relaxed font-breul">
                <p>
                  Restaurant Berns is de ideale locatie voor zakelijke diners, 
                  verjaardagen, jubilea en andere bijzondere momenten.
                </p>
                <p>
                  Wij denken graag met u mee over menusamenstelling, 
                  wijnarrangement en het creëren van de perfecte sfeer 
                  voor uw gelegenheid.
                </p>
                <p>
                  Neem contact met ons op om de mogelijkheden te bespreken.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="text-center">
          <div className="w-16 h-px bg-[#bc9c22] mx-auto mb-12"></div>
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#bc9c22] mb-8 font-aprila">
            Midden in het hart van Delft
          </h3>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-3xl mx-auto px-2 sm:px-0 font-breul">
            Restaurant Berns bevindt zich op een steenworp afstand van de historische markt van Delft, 
            tussen de karakteristieke grachten en monumentale panden die deze stad zo bijzonder maken.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
            <div className="bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22] mx-2 sm:mx-0">
              <h4 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Parkeren</h4>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                Openbare parkeergarages op loopafstand. Wij adviseren Parking Markt of Parking Zuidpoort.
              </p>
            </div>
            
            <div className="bg-black p-4 sm:p-6 lg:p-8 border border-[#bc9c22] mx-2 sm:mx-0">
              <h4 className="text-lg sm:text-xl font-light text-[#bc9c22] mb-4 font-aprila">Openbaar vervoer</h4>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-breul">
                5 minuten lopen vanaf station Delft. Tramhalte Markt op 2 minuten afstand.
              </p>
            </div>
          </div>
          
        </section>
      </div>
    </div>
  );
};

export default ContactPage;