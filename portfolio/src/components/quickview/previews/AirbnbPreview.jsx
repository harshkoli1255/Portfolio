import React, { useState } from 'react';
import { Home, Star, MapPin } from 'lucide-react';

const LISTINGS = [
  { id: 'villa', tag: 'Coastal', title: 'Cliffside Villa', location: 'Goa, India', price: '₹6,400 / night', rating: '4.92' },
  { id: 'cabin', tag: 'Mountain', title: 'Cedar Pine Cabin', location: 'Manali, India', price: '₹4,200 / night', rating: '4.88' },
  { id: 'loft', tag: 'City', title: 'Heritage Studio Loft', location: 'Mumbai, India', price: '₹5,100 / night', rating: '4.95' },
];

export default function AirbnbPreview() {
  const [selected, setSelected] = useState(0);
  const item = LISTINGS[selected];

  return (
    <div className="w-full h-full min-h-[220px] bg-[#1F1518] text-white p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Home className="w-4 h-4 text-[#FB7185]" />
          <span className="text-xs font-semibold">Airbnb Listings Explorer</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Sample Listing
        </span>
      </div>

      <div className="flex gap-1.5 py-2">
        {LISTINGS.map((l, idx) => (
          <button
            key={l.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(idx);
            }}
            className={`flex-1 px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer ${
              selected === idx
                ? 'bg-[#F43F5E] text-white font-semibold shadow-xs'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {l.tag}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white/5 border border-white/10 p-3 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sm text-white">{item.title}</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FBBF24]">
            <Star className="w-3.5 h-3.5 fill-current" /> {item.rating}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-white/70">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#FB7185]" /> {item.location}
          </span>
          <span className="font-mono font-bold text-white">{item.price}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-white/60 pt-2 border-t border-white/10">
        <span>Express · MongoDB · Passport.js · Joi</span>
        <span className="font-mono text-[#FB7185]">EJS Templates</span>
      </div>
    </div>
  );
}
