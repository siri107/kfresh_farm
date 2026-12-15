import { useState } from 'react';
import { motion } from 'framer-motion';
import cattle from '../assets/images/pasture.webp';

const steps = [
  ['Fresh green fodder', 'What is silage? Chopped green fodder preserved in airtight conditions to maintain feed quality. It starts with crops such as maize, sorghum (jowar) and Napier grass.'],
  ['Chopping', 'The green crop is cut into short pieces so it can be packed closely.'],
  ['Packing', 'Chopped fodder goes into a pit or trench and is pressed tight to remove as much air as practical.'],
  ['Sealing', 'The pit is covered with suitable plastic sheets and the edges are sealed.'],
  ['Finished silage', 'Fermentation takes about 45 days, depending on preparation conditions. The result keeps fodder available across seasons.'],
  ['Feeding', 'Silage supports more consistent feeding routines, cattle nutrition and farm management.'],
];

const bits = Array.from({ length: 36 }, (_, i) => [40 + (i % 9) * 38, 185 + Math.floor(i / 9) * 17, (i * 47) % 90 - 45]);

function Art({ step }) {
  if (step === 5) return <img src={cattle} alt="Cattle at the farm" />;
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={`Illustration: ${steps[step][0]}`}>
      {step === 0 && [60, 130, 200, 270, 340].map((x) => (
        <g key={x} stroke="#245C3A" strokeWidth="7" fill="none" strokeLinecap="round">
          <path d={`M${x} 270V70`} /><path d={`M${x} 200q-35-10-45-55M${x} 160q35-10 45-55M${x} 120q-30-5-38-45`} />
          <ellipse cx={x + 10} cy="190" rx="8" ry="22" fill="#D5AD55" stroke="none" />
        </g>
      ))}
      {step > 1 && <path d="M20 150L70 265H330L380 150" fill="none" stroke="#8a6b45" strokeWidth="14" />}
      {step > 0 && bits.map(([x, y, r], i) => (
        <rect key={i} x={step === 1 ? x : 70 + (x - 40) * 0.72} y={y} width="30" height="9" rx="3"
          fill={step === 4 ? (i % 2 ? '#8d8a3c' : '#b09a45') : i % 2 ? '#245C3A' : '#7fa05f'} transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {step === 3 && <path d="M15 160Q200 90 385 160" fill="#3b4a55" stroke="#22303a" strokeWidth="10" />}
    </svg>
  );
}

export default function Silage() {
  const [step, setStep] = useState(0);
  return (
    <section className="section soft">
      <div className="wrap">
        <header className="head"><span className="eyebrow">The silage story</span><h2>How Silage Supports Stronger Cattle Feeding.</h2></header>
        <div className="silage">
          <div className="silage-art">
            <motion.div key={step} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}>
              <Art step={step} />
            </motion.div>
          </div>
          <ol>
            {steps.map(([title, text], i) => (
              <motion.li key={title} className={i === step ? 'active' : ''} onViewportEnter={() => setStep(i)} viewport={{ margin: '-45% 0px -45% 0px' }}>
                <div className="silage-inline"><Art step={i} /></div>
                <h3>{i + 1}. {title}</h3><p>{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
