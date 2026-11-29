import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Heart, Sparkles, Star, RotateCcw } from 'lucide-react';

type Category = 'compliment' | 'funny' | 'task';

interface Item {
  text: string;
  category: Category;
}

const compliments: string[] = [
  'Si najkrajšia vec, čo sa mi kedy stala.',
  'Tvoj úsmev je moje obľúbené miesto na svete.',
  'Keď vojdeš do miestnosti, všetko je krajšie.',
  'Si silnejšia, než si myslíš a nežnejšia, než tušíš.',
  'Zamilovala som sa do teba a stále sa zamilovávam.',
  'Tvoje oči sú moja obľúbená farba.',
  'Si ten typ človeka, o ktorom sa píšu pesničky.',
  'Tvoj smiech je najlepší zvuk na svete.',
  'Si krásna aj keď si myslíš, že nie si.',
  'Mám ťa rada aj keď si ráno ešte nefungujúca.',
  'Tvoja energia je nákazlivá a ja chcem byť nakazená navždy.',
  'Si moja obľúbená notifikácia.',
  'Keby si bola pesnička, dala by som ťa na repeat.',
  'Si taká krásna, že by som na teba pozerala celé hodiny.',
  'Tvoja prítomnosť je môj najväčší komfort.',
  'Si dôvod, prečo sa teším na každý deň.',
  'Mať ťa je ako vyhrať v lotérii každý deň.',
  'Si moja najobľúbenejšia osoba. Bodka.',
  'Milujem, aká si. Presne taká.',
  'Si domov. Nech som kdekoľvek.',
];

const funnyOnes: string[] = [
  'Si taká hot, že by si mohla rozpustiť polárne čiapky.',
  'Mám na teba alergiu. Vždy keď ťa vidím, zrýchli sa mi tep.',
  'Si ako Wi-Fi. Bez teba sa cítim odpojená.',
  'Keby existoval recept na dokonalosť, ty by si bola ingrediencia.',
  'Si mojich obľúbených 100% batérie.',
  'Hľadala som ťa na Google Maps, ale navigácia ukázala "už si doma".',
  'Si taká sladká, že by si mala mať výstražný štítok.',
  'Zavolala som na 112 - potrebujem prvú pomoc, lebo si mi vzala dych.',
  'Si dôvod, prečo existuje emoji ❤️‍🔥.',
  'Moja mama ma učila nezdieľať najlepšie veci. Ale teba si nechávam.',
  'Si ako posledný kúsok čokolády - vždy ťa chcem celú.',
  'Keby som si mohla objednať dokonalý deň, zahŕňal by len teba.',
  'Tvoj outfit dnes? 10/10. Tvoja tvár? 11/10.',
  'Si taká cute, že by som na teba potrebovala recept od lekára.',
  'Ak by bola krása zločin, sedela by si doživotne.',
];

const tasks: string[] = [
  'Pošli jej správu: "Myslím na teba" bez dôvodu.',
  'Daj jej bozk na čelo hneď, ako ju uvidíš.',
  'Povedz jej nahlas tri veci, ktoré na nej miluješ.',
  'Priprav jej čaj alebo kakao bez toho, aby sa pýtala.',
  'Objím ju na aspoň 20 sekúnd. Počítaj potichu.',
  'Nechaj jej malý lísteček na mieste, kde ho nečaká.',
  'Zahraj sa na jej osobného DJ a pusti jej pesničku.',
  'Povedz jej kompiment, keď sa na to najmenej čaká.',
  'Pohlaď ju po vlasoch bez dôvodu.',
  'Pošli jej fotku niečoho, čo ti ju pripomenulo.',
  'Povedz jej "ďakujem, že si" a mysli to vážne.',
  'Prines jej niečo sladké domov.',
  'Naplánuj malé prekvapenie na najbližší víkend.',
  'Pozri sa jej do očí a povedz "si moja obľúbená".',
  'Zatancuj s ňou v kuchyni na náhodnú pesničku.',
];

const categoryInfo: Record<Category, { name: string; emoji: string; color: string; bg: string }> = {
  compliment: { name: 'Kompliment', emoji: '💕', color: '#E8456B', bg: '#FFF0F3' },
  funny: { name: 'Vtipná hláška', emoji: '😏', color: '#C5A46D', bg: '#FFF8EE' },
  task: { name: 'Romantická úloha', emoji: '✨', color: '#7C6FAB', bg: '#F5F0FF' },
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function App() {
  const [current, setCurrent] = useState<Item | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const generate = useCallback(() => {
    const categories: Category[] = ['compliment', 'funny', 'task'];
    const cat = pickRandom(categories);
    const pool = cat === 'compliment' ? compliments : cat === 'funny' ? funnyOnes : tasks;
    setCurrent({ text: pickRandom(pool), category: cat });
    setIsRevealed(true);
  }, []);

  const generateFromCategory = useCallback((cat: Category) => {
    const pool = cat === 'compliment' ? compliments : cat === 'funny' ? funnyOnes : tasks;
    setCurrent({ text: pickRandom(pool), category: cat });
    setIsRevealed(true);
  }, []);

  // REVEALED
  if (isRevealed && current) {
    const info = categoryInfo[current.category];
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="min-h-dvh flex flex-col items-center justify-center"
        style={{ background: info.bg, padding: '24px', paddingTop: 'max(24px, env(safe-area-inset-top, 24px))' }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '340px' }}>
          {/* Category */}
          <div style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2.5px', color: info.color, marginBottom: '12px' }}>
            {info.name}
          </div>

          {/* Emoji */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, type: 'spring' }}
            style={{ fontSize: '56px', marginBottom: '32px' }}
          >
            {info.emoji}
          </motion.div>

          {/* Text */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '24px',
              fontWeight: 600,
              color: '#172B20',
              textAlign: 'center',
              lineHeight: 1.4,
              marginBottom: '48px',
            }}
          >
            {current.text}
          </motion.p>

          {/* Actions */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={generate}
              style={{
                width: '100%',
                height: '54px',
                borderRadius: '14px',
                border: 'none',
                background: info.color,
                color: '#FFFFFF',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <RotateCcw size={16} strokeWidth={2} />
              Ďalší náhodný
            </motion.button>

            <div style={{ display: 'flex', gap: '8px' }}>
              {(['compliment', 'funny', 'task'] as Category[]).map((cat) => {
                const ci = categoryInfo[cat];
                return (
                  <button
                    key={cat}
                    onClick={() => generateFromCategory(cat)}
                    style={{
                      flex: 1,
                      padding: '12px 4px',
                      borderRadius: '12px',
                      border: `1px solid ${ci.color}25`,
                      background: current.category === cat ? `${ci.color}12` : 'transparent',
                      fontSize: '18px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {ci.emoji}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setIsRevealed(false)}
              style={{
                padding: '12px',
                background: 'none',
                border: 'none',
                fontSize: '12px',
                color: '#B5B0A8',
                cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Späť
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // HOME
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#FFF8F6', padding: '0 24px', paddingTop: 'max(20px, env(safe-area-inset-top, 20px))' }}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {/* Phone icon */}
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#B51D28',
            marginBottom: '24px',
            boxShadow: '0 8px 32px rgba(181, 29, 40, 0.2)',
          }}
        >
          <Phone size={32} strokeWidth={1.5} color="#FFFFFF" />
        </motion.div>

        {/* Title */}
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '34px',
          fontWeight: 700,
          color: '#172B20',
          textAlign: 'center',
          lineHeight: 1.15,
          marginBottom: '8px',
        }}>
          The Compliment<br />Hotline
        </h1>

        <p style={{ fontSize: '13px', color: '#999D96', textAlign: 'center', lineHeight: 1.6, marginBottom: '48px' }}>
          Zavolaj a dostaneš kompliment, vtipnú hlášku<br />alebo malú romantickú úlohu.
        </p>

        {/* Category buttons */}
        <div style={{ width: '100%', maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
          {(['compliment', 'funny', 'task'] as Category[]).map((cat) => {
            const info = categoryInfo[cat];
            return (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.98 }}
                onClick={() => generateFromCategory(cat)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '18px 20px',
                  borderRadius: '16px',
                  border: 'none',
                  background: '#FFFFFF',
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                }}
              >
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: info.bg,
                  fontSize: '20px',
                  flexShrink: 0,
                }}>
                  {info.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#172B20' }}>{info.name}</div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Random call button */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={generate}
          style={{
            width: '100%',
            maxWidth: '320px',
            height: '56px',
            borderRadius: '16px',
            border: 'none',
            background: '#B51D28',
            color: '#FFFFFF',
            fontSize: '15px',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            boxShadow: '0 4px 16px rgba(181, 29, 40, 0.15)',
          }}
        >
          <Phone size={18} strokeWidth={2} />
          Zavolať na hotline
        </motion.button>
      </div>

      {/* Bottom */}
      <div style={{ textAlign: 'center', paddingBottom: 'max(28px, calc(env(safe-area-inset-bottom, 0px) + 12px))', paddingTop: '24px' }}>
        <p style={{ fontFamily: "'Pinyon Script', cursive", fontSize: '15px', color: '#B51D28' }}>
          S láskou, tvoja škriatkyňa &#9825;
        </p>
      </div>
    </motion.div>
  );
}
