import { ShieldCheck, Truck } from 'lucide-react';

interface HeroProps {
  onOrderClick: () => void;
  onSeeAllClick: () => void;
}

export default function Hero({ onOrderClick, onSeeAllClick }: HeroProps) {
  return (
    <section id="home" className="pt-24 pb-12 bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-sm text-gray-600 font-medium">Easy way to make an order</p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="text-orange-600">CRAVING?</span>{' '}
              <span className="text-gray-900">We'll bring</span>
              <br />
              <span className="text-gray-900">happiness to </span>
              <span className="text-orange-600">your door</span>
            </h1>
            <p className="text-gray-600 max-w-md leading-relaxed">
              Delicious food made with love and delivered fresh to your doorstep. Order now and taste the difference!
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOrderClick}
                className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Order now ›
              </button>
              <button
                onClick={onSeeAllClick}
                className="border-2 border-orange-600 text-orange-600 px-6 py-3 rounded-lg font-medium hover:bg-orange-50 transition-all hover:scale-105"
              >
                See all foods
              </button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Truck className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-sm text-gray-700">No shipping charge</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-sm text-gray-700">100% secure checkout</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
            <div className="relative">
              <svg viewBox="0 0 500 500" className="w-full h-auto">
                <ellipse cx="250" cy="400" rx="200" ry="40" fill="#e5e7eb" opacity="0.3"/>

                <ellipse cx="250" cy="280" rx="140" ry="140" fill="#f97316"/>

                <rect x="180" y="200" width="140" height="100" rx="20" fill="#ea580c"/>
                <rect x="185" y="205" width="130" height="90" rx="15" fill="#f97316"/>

                <circle cx="200" cy="340" r="45" fill="#1f2937"/>
                <circle cx="200" cy="340" r="25" fill="#f3f4f6"/>
                <circle cx="300" cy="340" r="45" fill="#1f2937"/>
                <circle cx="300" cy="340" r="25" fill="#f3f4f6"/>

                <path d="M 150 240 Q 150 200 180 200 L 200 200" stroke="#f97316" strokeWidth="8" fill="none" strokeLinecap="round"/>
                <path d="M 320 200 L 340 200 Q 370 200 370 240" stroke="#f97316" strokeWidth="8" fill="none" strokeLinecap="round"/>

                <rect x="210" y="180" width="80" height="30" rx="15" fill="#1f2937"/>
                <rect x="215" y="185" width="70" height="20" rx="10" fill="#374151"/>

                <ellipse cx="330" cy="160" rx="35" ry="50" fill="#f97316" transform="rotate(-20 330 160)"/>
                <path d="M 310 140 L 330 100 L 350 140" fill="#ea580c"/>

                <path d="M 380 200 Q 420 180 440 200 Q 460 220 440 240 Q 420 260 400 250" fill="#fca5a5" opacity="0.6"/>
                <path d="M 100 280 Q 70 290 60 310 Q 50 330 70 340 Q 90 350 100 330" fill="#fca5a5" opacity="0.6"/>

                <g transform="translate(200, 120)">
                  <ellipse cx="0" cy="0" rx="25" ry="30" fill="#f97316"/>
                  <ellipse cx="-8" cy="-5" rx="15" ry="20" fill="#ea580c"/>
                  <rect x="-3" y="-20" width="6" height="15" fill="#ea580c" rx="3"/>
                  <circle cx="-5" cy="-8" r="3" fill="#1f2937"/>
                  <circle cx="5" cy="-8" r="3" fill="#1f2937"/>
                  <path d="M -5 0 Q 0 3 5 0" stroke="#1f2937" strokeWidth="2" fill="none"/>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
