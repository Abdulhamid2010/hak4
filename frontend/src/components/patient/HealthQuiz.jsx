import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Coins, Headphones, CheckCircle2 } from 'lucide-react';
import { soundManager } from '../../utils/sound';
import confetti from 'canvas-confetti';

const QUIZ = [
  {
    q: 'Kuniga kamida necha stakan suv ichish tavsiya etiladi?',
    options: ['2-3', '6-8', '12-15'],
    correct: 1,
    tip: '6–8 stakan suv — kunlik norma.'
  },
  {
    q: 'Qon bosimi 140/90 dan yuqori bo\'lsa kimga murojaat qilish kerak?',
    options: ['Stomatolog', 'Kardiolog', 'Oftalmolog'],
    correct: 1,
    tip: 'Yuqori qon bosimi — kardiolog.'
  },
  {
    q: 'MedQueue da elektron retsept kodi qanday boshlanadi?',
    options: ['QR-', 'RX-', 'MQ-'],
    correct: 1,
    tip: 'Elektron retsept: RX-....'
  }
];

const PODCASTS = [
  { id: 1, title: '1 daqiqa: Qon bosimini nazorat', dur: '1:00' },
  { id: 2, title: '1 daqiqa: Navbatda stressni kamaytirish', dur: '1:00' },
  { id: 3, title: '1 daqiqa: Antibiotiklarni to\'g\'ri ichish', dur: '0:58' },
];

export const HealthQuiz = () => {
  const { currentUser } = useAuth();
  const [balance, setBalance] = useState(0);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState('');

  const load = async () => {
    if (!currentUser?.id) return;
    try {
      const res = await api.getMedCoins(currentUser.id);
      if (res.success) setBalance(res.balance);
    } catch (e) {
      setBalance(currentUser.medcoins || 0);
    }
  };

  useEffect(() => { load(); }, [currentUser?.id]);

  const answer = async (idx) => {
    const item = QUIZ[step];
    const ok = idx === item.correct;
    setFeedback(ok ? `✅ +15 MedCoins · ${item.tip}` : `❌ ${item.tip}`);
    if (ok) {
      soundManager.playSuccessChime();
      try {
        const res = await api.awardMedCoins(currentUser.id, {
          amount: 15,
          reason: `Health Quiz: ${item.q.slice(0, 40)}`
        });
        if (res.success) setBalance(res.balance);
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
      } catch (e) {
        setBalance((b) => b + 15);
      }
    } else {
      soundManager.playClick();
    }
    setTimeout(() => {
      setFeedback('');
      if (step + 1 >= QUIZ.length) setDone(true);
      else setStep(step + 1);
    }, 1200);
  };

  return (
    <div className="med-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Coins className="w-4 h-4 text-amber-500" />
            Edutainment · Health Quiz
          </h3>
          <p className="text-[11px] text-slate-500">O'ynang, MedCoins yiging, 1 daqiqalik podkast tinglang</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1.5 rounded-xl text-xs font-black">
          {balance} MC
        </div>
      </div>

      {!done ? (
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-800">{step + 1}/{QUIZ.length}. {QUIZ[step].q}</p>
          <div className="grid gap-2">
            {QUIZ[step].options.map((opt, i) => (
              <button
                key={opt}
                onClick={() => answer(i)}
                className="text-left text-xs px-3 py-2.5 rounded-xl border border-slate-200 hover:border-teal-400 hover:bg-teal-50 transition-all"
              >
                {opt}
              </button>
            ))}
          </div>
          {feedback && <p className="text-xs font-semibold text-slate-600">{feedback}</p>}
        </div>
      ) : (
        <div className="text-center py-4 space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
          <p className="text-sm font-bold text-slate-800">Quiz yakunlandi!</p>
          <button onClick={() => { setDone(false); setStep(0); }} className="btn-secondary text-xs">
            Qayta o'ynash
          </button>
        </div>
      )}

      <div className="border-t border-slate-100 pt-3 space-y-2">
        <p className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1">
          <Headphones className="w-3.5 h-3.5" /> 1 daqiqalik podkastlar
        </p>
        {PODCASTS.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              soundManager.playNeonBlip();
              soundManager.speak(p.title);
            }}
            className="w-full flex items-center justify-between text-xs bg-slate-50 hover:bg-sky-50 rounded-lg px-3 py-2 border border-slate-100"
          >
            <span className="font-medium text-slate-700">{p.title}</span>
            <span className="font-mono text-slate-400">{p.dur}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
