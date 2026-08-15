import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Users, Plus, Trash2, UserPlus } from 'lucide-react';
import { soundManager } from '../../utils/sound';

export const FamilyHub = ({ onSelectMember }) => {
  const { currentUser } = useAuth();
  const [members, setMembers] = useState([]);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Farzand');
  const [phone, setPhone] = useState('');
  const [selected, setSelected] = useState(null);

  const load = async () => {
    if (!currentUser?.id) return;
    try {
      const res = await api.getFamily(currentUser.id);
      if (res.success) setMembers(res.members || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { load(); }, [currentUser?.id]);

  const add = async () => {
    if (!name.trim()) return;
    try {
      await api.addFamilyMember(currentUser.id, {
        full_name: name.trim(),
        relation,
        phone
      });
      soundManager.playSuccessChime();
      setName('');
      setPhone('');
      load();
    } catch (e) {
      alert(e.message);
    }
  };

  const remove = async (id) => {
    if (!confirm("Oila a'zosini o'chirasizmi?")) return;
    await api.deleteFamilyMember(currentUser.id, id);
    load();
  };

  return (
    <div className="med-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-teal-600" />
            Smart Family Hub
          </h3>
          <p className="text-[11px] text-slate-500">Bitta profil orqali oila a'zolariga navbat</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            setSelected(null);
            onSelectMember?.(null);
            soundManager.playClick();
          }}
          className={`filter-pill ${!selected ? 'active' : ''}`}
        >
          Men ({currentUser?.full_name?.split(' ')[0]})
        </button>
        {members.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              setSelected(m.id);
              onSelectMember?.(m);
              soundManager.playClick();
            }}
            className={`filter-pill ${selected === m.id ? 'active' : ''}`}
          >
            {m.full_name} · {m.relation}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="F.I.Sh"
          className="border border-slate-200 rounded-xl px-3 py-2 sm:col-span-1"
        />
        <select
          value={relation}
          onChange={(e) => setRelation(e.target.value)}
          className="border border-slate-200 rounded-xl px-3 py-2 bg-white"
        >
          <option>Farzand</option>
          <option>Ota</option>
          <option>Ona</option>
          <option>Turmush o'rtog'i</option>
          <option>Boshqa</option>
        </select>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Telefon"
          className="border border-slate-200 rounded-xl px-3 py-2"
        />
        <button onClick={add} className="btn-primary text-xs py-2">
          <UserPlus className="w-3.5 h-3.5" /> Qo'shish
        </button>
      </div>

      {members.length > 0 && (
        <div className="space-y-1.5">
          {members.map((m) => (
            <div key={m.id} className="flex items-center justify-between text-xs bg-slate-50 rounded-lg px-3 py-2">
              <span><strong>{m.full_name}</strong> · {m.relation} {m.phone && `· ${m.phone}`}</span>
              <button onClick={() => remove(m.id)} className="text-rose-500 hover:text-rose-700">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
