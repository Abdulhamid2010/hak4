import React, { useState } from 'react';
import { Sparkles, HeartPulse, Stethoscope, Baby, Brain, Eye, TestTube, X, ArrowRight } from 'lucide-react';
import { AnatomyHologram, symptomToOrgan } from '../effects/AnatomyHologram';
import { fireShockwave } from '../effects/Shockwave';
import { soundManager } from '../../utils/sound';

const SYMPTOMS_DATABASE = [
  {
    id: 'sym-1',
    title: "Yurak qisishi va qon bosimi ko'tarilishi",
    description: "Ko'krak sohasida og'irlik, hansirash, qon bosimi 140/90 dan yuqori",
    recommended_specialty: "Kardiolog",
    icon: HeartPulse,
    color: "rose"
  },
  {
    id: 'sym-2',
    title: "Umumiy holsizlik, shamollash va yo'tal",
    description: "Harorat ko'tarilishi, tomoq og'rig'i, burun oqishi yoki bronxial yo'tal",
    recommended_specialty: "Terapevt",
    icon: Stethoscope,
    color: "sky"
  },
  {
    id: 'sym-3',
    title: "Bolalar salomatligi va emlash",
    description: "Kichik yoshdagi bolalarda shamollash, isitma, oshqozon bezovtaligi yoki profilaktik ko'rik",
    recommended_specialty: "Pediatr",
    icon: Baby,
    color: "amber"
  },
  {
    id: 'sym-4',
    title: "Bosh og'rig'i, uyqusizlik, asabiylashish",
    description: "Surunkali bosh og'rig'i, bo'yin-yelka sohasidagi og'riqlar, qo'l-oyoq uvushishi",
    recommended_specialty: "Nevropatolog",
    icon: Brain,
    color: "indigo"
  },
  {
    id: 'sym-5',
    title: "Ko'rishning xiralashishi yoki qizarish",
    description: "Ko'zda quruqlik, qizarish, kompyuterda uzoq ishlash oqibatidagi charchoq",
    recommended_specialty: "Oftalmolog",
    icon: Eye,
    color: "teal"
  },
  {
    id: 'sym-6',
    title: "Laboratoriya tahlillari (OAK, Biokimyo, Glyukoza)",
    description: "Tezkor qon tahlili, gormonlar yoki biokimyoviy tahlillarni navbatsiz topshirish",
    recommended_specialty: "Laboratoriya & Tahlil",
    icon: TestTube,
    color: "purple"
  }
];

export const TriageModal = ({ isOpen, onClose, onSelectSpecialty }) => {
  const [selectedSymptom, setSelectedSymptom] = useState(null);

  if (!isOpen) return null;

  const organ = selectedSymptom
    ? symptomToOrgan(selectedSymptom.recommended_specialty)
    : 'heart';

  return (
    <div className="modal-backdrop">
      <div className="modal-content p-6 max-w-3xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-cyan-500/20 text-cyan-300 rounded-xl border border-cyan-400/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold brand-display">AI Simptom Triaji · 3D Anatomy</h2>
              <p className="text-xs text-slate-400">Organ tanlang — hologram zoom + shockwave</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnatomyHologram organ={organ} active={isOpen} />

          <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
            {SYMPTOMS_DATABASE.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedSymptom?.id === item.id;

              return (
                <div
                  key={item.id}
                  onClick={(e) => {
                    setSelectedSymptom(item);
                    soundManager.playNeonBlip();
                    fireShockwave(e, '#22d3ee');
                  }}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 liquid-morph ${
                    isSelected
                      ? 'border-cyan-400/60 bg-cyan-500/10 ring-1 ring-cyan-400/40'
                      : 'border-white/10 hover:border-cyan-500/30 hover:bg-white/5'
                  }`}
                >
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 shrink-0 text-cyan-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-100">{item.title}</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 shrink-0">
                        {item.recommended_specialty}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-400 hover:text-slate-200 px-3 py-2 cursor-pointer"
          >
            Bekor qilish
          </button>

          <button
            disabled={!selectedSymptom}
            onClick={(e) => {
              if (selectedSymptom) {
                soundManager.playWhoosh();
                fireShockwave(e, '#34d399');
                onSelectSpecialty(selectedSymptom.recommended_specialty);
                onClose();
              }
            }}
            className={`btn-primary text-xs ${!selectedSymptom ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span>Shifokorlarni ko'rish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
