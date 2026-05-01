import React from 'react';

const MenuPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <section className="relative">
        <div className="h-48 sm:h-64 lg:h-96 bg-cover bg-center bg-no-repeat"
             style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://i.imgur.com/YC0w4bK.jpg')"}}>
          <div className="flex items-center justify-center h-full text-center px-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#bc9c22] font-aprila">Menu</h1>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-6">Lunch</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Italian meatball sandwich</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 14,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Kroketten brood</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">rund of garnaal</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 11,50/15,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Eggs benedict</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">bernaissesaus en zalm of bacon</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 14,00</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Avocado toast</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met een gepocheerd eitje</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 12,00</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Salade warme brie</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met honing en walnoten</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 13,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Smashburger</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">kaas en salade</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 15,00</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Croque monsieur</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met bechamelsaus en gruyère</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 10,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Saté ayam</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">stokbrood en kruidenboter</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 15,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Loaded fries</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met BBQ-pulled beef en rouwkost</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 12,50</p>
                </div>
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">Borrel</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Brood met smeersels</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 8,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Bitterballen 8 stks.</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 11,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Bittergarnituur 12stks.</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 16,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Borrelplank</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 29,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Oesters met vinaigrette</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50 per stuk</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Proeverij van koude voorgerechten</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">garnalencocktail, gerookte paling, vitello tonnato, steak tartare en toast met boter</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 26,50</p>
                </div>
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">Vegetarisch</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Franse uiensoep</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 11,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Paddenstoelen risotto</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 19,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Bladerdeegschotel</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met camembert, champignons, tomaat, bieslook en crème fraîche</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 21,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Kaasfondue</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm"></p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 22,50</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-6">Voorgerechten</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Hollandse garnalen cocktail</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met toast en boter</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 18,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Steak tartare</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">klassieke condimenten en saus apart</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 16,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Vitello tonnato</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">dungesneden kalfsmuis, tonijnmayonaise en kappertjes</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 14,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Gerookte paling</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met toast en boter</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 17,50</p>
                </div>
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">Hoofdgerechten</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Gegrilde biefstuk</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met frietjes, salade en pepersaus</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 26,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Gebakken Noordzee tong</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">à la meunière met frietjes en salade</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 29,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Wilde stoof</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met gegratineerde aardappel-mousseline, witlof en wintergroente</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 24,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Zeebaars</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">Op de huid gebakken met knolselderijpuree, wintergroenten en een truffeljus</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 26,50</p>
                </div>
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">Nagerechten</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Moelleux au chocolate</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met slagroom</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 11,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Dame blanche</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">met vanilleroomijs, chocoladesaus en slagroom</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 10,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Kaasplankje</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">4 soorten kaas met vijgenbrood en chutney</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 16,50</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-700 pt-16">
          <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-8 text-center">Gewoon ouderwets lekker</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Uiensoep</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm italic text-gray-400">Origineel exceptioneel</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 8,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Wissel soep</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm italic text-gray-400">Origineel exceptioneel</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 8,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Bosk lamsijse</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">spek - crème fraiche - Gruyère, Blauwe kaas - walnoot - peer.</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 12,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Charcuterie</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">Diverse soorten ham en truffel salami en brood.</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 18,50</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Fromagerie</h3>
                <div className="flex justify-between items-start">
                  <p className="text-sm">Vier soorten Franse kaas.</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 16,50</p>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-light text-[#bc9c22] font-aprila mt-8 mb-4">Tussendoor</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Portie kaas</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 7,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Portie bitterballen 8 (Holtkamp)</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 8,00</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-light text-[#bc9c22] font-aprila mb-4">Broodjes</h3>
              <p className="text-sm italic text-[#bc9c22] mb-6">Brioche broodje</p>

              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Brie</h4>
                    <p className="text-sm">Zachte boeren brie.</p>
                  </div>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 5,50</p>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Vitello tonato</h4>
                    <p className="text-sm">Huis gebraden kalfsmuis.</p>
                  </div>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 6,50</p>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Steak tartaar</h4>
                    <p className="text-sm">Huisgemaakt volgens klassiek recept.</p>
                  </div>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,50</p>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Holtkamp kroket</h4>
                    <p className="text-sm">De beroemde Holtkamp kroket!</p>
                  </div>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 7,00</p>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Holtkamp garnalenkroket</h4>
                    <p className="text-sm">De beroemde Holtkamp kroket!</p>
                  </div>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 8,00</p>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Ei</h4>
                    <p className="text-sm">Oeuf mayonaise.</p>
                  </div>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 4,50</p>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Gerookte paling (Eveleens)</h4>
                    <p className="text-sm">De beroemde uit Burgerveen.</p>
                  </div>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,50</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-700 pt-16">
          <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-8 text-center">Wijnen</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-light text-[#bc9c22] font-aprila mb-6">Wit</h3>
              <div className="flex justify-between items-center mb-4 text-sm font-semibold">
                <div className="flex-1"></div>
                <div className="flex gap-8 ml-4">
                  <span className="text-right w-16">Glas</span>
                  <span className="text-right w-16">Fles</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Domaine la Croix Belle - Berûla Blanc Laurène 2024</p>
                    <p className="text-xs text-gray-400">...</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 6,00</p>
                    <p className="font-semibold text-right w-16">€ 30,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Bodega J. Fernando - Verdejo Rueda 2024</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 28,50</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Bodega Inurrieta - Orchidea Sauvignon Blanc 2024</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 5,90</p>
                    <p className="font-semibold text-right w-16">€ 29,50</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Domaine des Chênes - Muscat de Rivesaltes 2019</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 6,90</p>
                    <p className="font-semibold text-right w-16">€ 48,30</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Vignerons de Cebazan - Regard d'Artiste Orange & Vegan 2024</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 7,20</p>
                    <p className="font-semibold text-right w-16">€ 36,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Torre del vescovi - Pinot gricio 2023</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 7,60</p>
                    <p className="font-semibold text-right w-16">€ 36,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Les Hauts de Montarela - Chardonnay Fût 2023</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 7,60</p>
                    <p className="font-semibold text-right w-16">€ 38,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Domaine des Chênes - Rivesaltes Ambré 2011</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 11,20</p>
                    <p className="font-semibold text-right w-16">€ 78,40</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Château de la Cassemichère - Muscadet Clos du Bon Curé 2020</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 44,50</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Lequin-Colin - Chardonnay 2020</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 52,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Weingut Schauss - Riesling Halenberg Spätlese trocken 2021</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 57,50</p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">Bubbels</h3>

              <div className="space-y-3">
                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Louis Perdrier - Crémant Brut 0,20 liter</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 9,20</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Mas Macia - Cava Brut</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 9,75</p>
                    <p className="font-semibold text-right w-16">€ 39,00</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-light text-[#bc9c22] font-aprila mb-6">Rood</h3>
              <div className="flex justify-between items-center mb-4 text-sm font-semibold">
                <div className="flex-1"></div>
                <div className="flex gap-8 ml-4">
                  <span className="text-right w-16">Glas</span>
                  <span className="text-right w-16">Fles</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Domaine la Croix Belle - Berûla Rouge Madeleine 2024</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 6,00</p>
                    <p className="font-semibold text-right w-16">€ 30,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Bodega J. Fernando - Tempranillo Barrica 6 meses 2023</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 5,90</p>
                    <p className="font-semibold text-right w-16">€ 29,50</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Vignerons de Cebazan - Regard d'Artiste Rouge Vegan 2024</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 7,20</p>
                    <p className="font-semibold text-right w-16">€ 36,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Corvezzo - La Traversata Primitivo 2022</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 7,80</p>
                    <p className="font-semibold text-right w-16">€ 39,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Domaine des Chênes - Rivesaltes Tuilé 2012</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 8,90</p>
                    <p className="font-semibold text-right w-16">€ 62,30</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Bastide St Dominique - Côtes du Rhône Villages 2022</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 47,50</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Lequin-Colin - Pinot Noir 2020</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 55,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Custoza - Cordisasso Rosso 2020</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 58,50</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Domaine Anita - Moulin-à-Vent La Rochelle 2022</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 87,50</p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">Rosé</h3>
              <div className="flex justify-between items-center mb-4 text-sm font-semibold">
                <div className="flex-1"></div>
                <div className="flex gap-8 ml-4">
                  <span className="text-right w-16">Glas</span>
                  <span className="text-right w-16">Fles</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Domaine la Croix Belle - Berûla Rosé Joséphine 2024</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 6,00</p>
                    <p className="font-semibold text-right w-16">€ 30,00</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Weingut Julius - Sparkling Zero Rosé 0.0%</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16">€ 7,50</p>
                    <p className="font-semibold text-right w-16">€ 37,50</p>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-700 pb-2">
                  <div className="flex-1">
                    <p className="font-medium">Leo&Nine - Crush Rose 2023</p>
                  </div>
                  <div className="flex gap-8 ml-4 whitespace-nowrap">
                    <p className="font-semibold text-right w-16"></p>
                    <p className="font-semibold text-right w-16">€ 37,50</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-700 pt-16">
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-8">Warme dranken</h2>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Koffie</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,40</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Americano</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,40</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Espresso</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,20</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Dubbele espresso</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 4,80</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Cappuccino</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,60</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Koffie verkeerd</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,60</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Latte macchiato</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 4,20</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Thee</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,60</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Munt thee</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 4,20</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Gember thee</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 4,20</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Irish coffee</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,80</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Spanish coffee</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,80</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">French coffee</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,80</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Italian coffee</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,80</p>
                </div>
              </div>

              <h3 className="text-2xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">P.S.V</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Rode Port</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 5,00</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Sherry</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 5,00</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Vermouth</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 5,00</p>
                </div>
              </div>

              <h3 className="text-2xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">Cocktails</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Espresso Martini</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Mojito</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Margarita</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Pornstar martini</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 9,50</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-light text-[#bc9c22] font-aprila mb-8">Frisdrank</h2>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Coca cola</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Cola zero</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Fanta cassis</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Fanta anas</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Ice tea</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Ice tea green</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Chocomel</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,80</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Appelsap</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,80</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Tomatensap</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,80</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Rood</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Blauw</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Tonic</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Bitterlemon</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Ginger ale</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Ginger beer</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Crodino</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
              </div>

              <h3 className="text-2xl font-light text-[#bc9c22] font-aprila mb-6 mt-12">Bieren</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Bier flesje tap fluit</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,20</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Brand weizen</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 4,80</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Affligem blond</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 5,20</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">0.0</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 3,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Duvel</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 5,50</p>
                </div>
                <div className="flex justify-between items-start">
                  <p className="font-semibold">Bullebak weizen trippel</p>
                  <p className="font-semibold ml-4 whitespace-nowrap">€ 5,50</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
