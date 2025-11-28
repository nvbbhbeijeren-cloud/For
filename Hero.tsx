import React from 'react';
import { ViewState } from '../types';
import { MapPin, Coffee, Sun, ArrowRight } from 'lucide-react';

interface Props {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<Props> = ({ setView }) => {
  return (
    <div className="relative overflow-hidden bg-white">
      {/* Decorative background blob */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-gradient-to-br from-orange-100/50 to-pink-100/40 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto pt-10 pb-24 lg:pb-48">
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-orange-600 font-bold text-sm mb-8 shadow-sm">
              <span className="animate-pulse mr-2 h-2 w-2 rounded-full bg-orange-500"></span>
              De #1 Stadsgids App
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-gray-900 tracking-tight mb-8 leading-[1.1]">
              Ontdek het echte <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
                Valencia
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 font-medium leading-relaxed mb-10 max-w-lg">
              Beleef de stad als een local. Vind verborgen parels, geniet van exclusieve kortingen bij toprestaurants en plan je perfecte trip met onze slimme technologie.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setView(ViewState.PLANNER)}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 transition-all transform hover:scale-105 shadow-xl shadow-orange-500/20"
              >
                Maak Reisplan
              </button>
              <button
                onClick={() => setView(ViewState.MAP)}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-2xl text-orange-600 bg-white border-2 border-orange-100 hover:bg-orange-50 hover:border-orange-200 transition-all transform hover:scale-105 shadow-sm"
              >
                Bekijk Hotspots
              </button>
            </div>
          </div>

          {/* Hero Image Grid - Adjusted to prevent overlap */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full hidden md:block">
            <div className="absolute top-0 right-0 w-4/5 h-4/5 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-[3rem] rotate-3 opacity-20 transform translate-x-4"></div>
            <div className="absolute inset-0 grid grid-cols-2 gap-4 p-4">
               {/* Left Column */}
              <div className="space-y-4 pt-12">
                 <div className="relative h-64 overflow-hidden rounded-3xl shadow-xl transform transition-transform hover:scale-[1.02] duration-500">
                    <img
                      className="absolute inset-0 h-full w-full object-cover"
                      src="https://images.unsplash.com/photo-1534008897995-27a23e859048?auto=format&fit=crop&w=800&q=80"
                      alt="Futuristic Valencia"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
                      <span className="text-white font-bold text-lg">Stad van Kunst</span>
                    </div>
                 </div>
                 <div className="relative h-48 overflow-hidden rounded-3xl shadow-xl bg-orange-100 transform transition-transform hover:scale-[1.02] duration-500">
                     <img
                      className="absolute inset-0 h-full w-full object-cover"
                      src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80"
                      alt="Cocktails"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
                      <span className="text-white font-bold text-lg">Nachtleven</span>
                    </div>
                 </div>
              </div>
              
              {/* Right Column */}
              <div className="space-y-4">
                 <div className="relative h-48 overflow-hidden rounded-3xl shadow-xl transform transition-transform hover:scale-[1.02] duration-500">
                     <img
                      className="absolute inset-0 h-full w-full object-cover"
                      src="https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=800&q=80"
                      alt="Paella"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
                      <span className="text-white font-bold text-lg">Gastronomie</span>
                    </div>
                 </div>
                 <div className="relative h-64 overflow-hidden rounded-3xl shadow-xl transform transition-transform hover:scale-[1.02] duration-500">
                     <img
                      className="absolute inset-0 h-full w-full object-cover"
                      src="https://images.unsplash.com/photo-1596541663957-3075670868a6?auto=format&fit=crop&w=800&q=80"
                      alt="Historic"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
                      <span className="text-white font-bold text-lg">Historie</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Features strip - Adjusted negative margin for better responsiveness */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pb-20 -mt-12 lg:-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          <div onClick={() => setView(ViewState.MAP)} className="group cursor-pointer">
            <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 transform hover:-translate-y-2 border border-white h-full flex flex-col items-start relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                  <MapPin size={100} className="text-blue-500" />
               </div>
              <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <MapPin size={32} />
              </div>
              <h3 className="font-extrabold text-2xl text-gray-900 mb-3">50+ Hotspots</h3>
              <p className="text-gray-600 text-base leading-relaxed mb-6 font-medium">Een gecureerde lijst van de leukste plekken, van strand tot stad.</p>
              <div className="mt-auto flex items-center text-blue-600 font-bold group-hover:translate-x-2 transition-transform">
                Ontdek kaart <ArrowRight size={18} className="ml-2" />
              </div>
            </div>
          </div>
          
          <div onClick={() => setView(ViewState.PREMIUM)} className="group cursor-pointer">
            <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 transform hover:-translate-y-2 border border-white h-full flex flex-col items-start relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                  <Coffee size={100} className="text-orange-500" />
               </div>
              <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <Coffee size={32} />
              </div>
              <h3 className="font-extrabold text-2xl text-gray-900 mb-3">Lokale Deals</h3>
              <p className="text-gray-600 text-base leading-relaxed mb-6 font-medium">Bespaar direct bij onze partners als Premium lid.</p>
              <div className="mt-auto flex items-center text-orange-600 font-bold group-hover:translate-x-2 transition-transform">
                Bekijk voordelen <ArrowRight size={18} className="ml-2" />
              </div>
            </div>
          </div>
          
          <div onClick={() => setView(ViewState.PLANNER)} className="group cursor-pointer">
            <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-300 transform hover:-translate-y-2 border border-white h-full flex flex-col items-start relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                  <Sun size={100} className="text-yellow-500" />
               </div>
              <div className="p-4 bg-yellow-50 text-yellow-600 rounded-2xl mb-6 group-hover:bg-yellow-500 group-hover:text-white transition-colors duration-300">
                <Sun size={32} />
              </div>
              <h3 className="font-extrabold text-2xl text-gray-900 mb-3">Slimme Planner</h3>
              <p className="text-gray-600 text-base leading-relaxed mb-6 font-medium">Jouw ideale dagplanning in seconden gemaakt.</p>
              <div className="mt-auto flex items-center text-yellow-600 font-bold group-hover:translate-x-2 transition-transform">
                Start planner <ArrowRight size={18} className="ml-2" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;