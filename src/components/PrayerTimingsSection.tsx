import React, { useState } from 'react';
import { PRAYER_TIMINGS } from '../data/menuData';
import { PrayerTime } from '../types';
import { Clock, CheckCircle2, Bell, Sparkles } from 'lucide-react';

export const PrayerTimingsSection: React.FC = () => {
  const [timings, setTimings] = useState<PrayerTime[]>(PRAYER_TIMINGS);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [tempTime, setTempTime] = useState('');

  const handleEditClick = (index: number) => {
    setEditingIndex(index);
    setTempTime(timings[index].time);
  };

  const handleSaveTime = (index: number) => {
    const updated = [...timings];
    updated[index].time = tempTime;
    setTimings(updated);
    setEditingIndex(null);
  };

  return (
    <section id="prayer" className="py-24 bg-zinc-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full mb-4">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300 tracking-wider uppercase">
              Blessed Timings
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Daily <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Prayer Timings</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            At Fresco Fresh Pizza, we observe daily prayers. Our restaurant pauses operations briefly during prayer times to facilitate staff and guests. (Demo times are fully editable).
          </p>
        </div>

        {/* Timings Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {timings.map((prayer, index) => {
            const isEditing = editingIndex === index;

            return (
              <div
                key={prayer.name}
                className={`rounded-3xl p-6 border transition-all duration-300 relative flex flex-col justify-between ${
                  prayer.isCurrent
                    ? 'bg-gradient-to-b from-emerald-950/40 to-zinc-950 border-emerald-500/50 shadow-2xl shadow-emerald-950/50'
                    : 'bg-zinc-950 border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                {prayer.isCurrent && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow">
                    Current Prayer
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-bold text-xl">{prayer.name}</h3>
                    <Bell className={`w-5 h-5 ${prayer.isCurrent ? 'text-emerald-400 animate-bounce' : 'text-zinc-500'}`} />
                  </div>

                  <div className="mb-4">
                    <span className="text-xs text-zinc-500 block uppercase tracking-wider mb-1">Azaan Time</span>
                    {isEditing ? (
                      <div className="flex gap-2 mt-1">
                        <input
                          type="text"
                          value={tempTime}
                          onChange={(e) => setTempTime(e.target.value)}
                          className="bg-zinc-900 border border-emerald-500 text-white px-3 py-1.5 rounded-xl text-sm w-full focus:outline-none"
                        />
                        <button
                          onClick={() => handleSaveTime(index)}
                          className="bg-emerald-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-extrabold text-white font-mono">{prayer.time}</span>
                        <button
                          onClick={() => handleEditClick(index)}
                          className="text-[11px] text-zinc-400 hover:text-emerald-400 underline"
                          title="Click to edit demo time"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Iqamah</span>
                  <span className="text-emerald-400 font-bold font-mono">{prayer.iqamah}</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
