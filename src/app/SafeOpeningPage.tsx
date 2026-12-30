import { useEffect } from 'react';
import './safe-opening.css';

const phone = '+27 81 539 5646';
const phoneLink = 'tel:+27815395646';
const whatsappLink = 'https://wa.me/27815395646';
const catalogueUrl = `${import.meta.env.BASE_URL}assets/safes/Unlocked-SA-Catalogue.pdf`;
const description = 'Safe opening for homes, offices, shops, hotels and guest houses in Fontainebleau and Randburg. Call UNLOCKED SA on +27 81 539 5646.';
const safeAsset = (filename: string) => `${import.meta.env.BASE_URL}assets/safes/${filename}`;

const safeGroups = [
  {
    heading: 'Fire safes and document safes',
    description: 'Heavy doors, relocking devices and fire lining. These need patience and the right method, not a crowbar.',
    safes: [
      { image: 'fire-cabinet.jpg', name: 'Large fire safe', copy: 'Digital lock. Offices, accounts rooms, records.', alt: 'Large fire safe with a digital lock' },
      { image: 'fire-office.jpg', name: 'Office fire safe', copy: 'Digital lock. Lock-outs and handle faults.', alt: 'Office fire safe with digital keypad and handle' }
    ]
  },
  {
    heading: 'Combination and cabinet safes',
    description: 'Lost the numbers, bought the business, or inherited the safe? We open dial locks and set a new combination.',
    safes: [
      { image: 'dial-front.jpg', name: 'Dial combination safe', copy: 'Forgotten or lost combinations.', alt: 'Safe with a round dial combination lock' },
      { image: 'dial-side.jpg', name: 'High cabinet safe', copy: 'Stiff dials, jammed handles.', alt: 'Tall cabinet safe with a combination dial' },
      { image: 'cabinet-open.jpg', name: 'Shelved cabinet safe', copy: 'Opened, checked and handed back.', alt: 'Open cabinet safe with interior shelves' }
    ]
  },
  {
    heading: 'Home and small business safes',
    description: 'Flat batteries, forgotten codes, missing override keys and jammed bolts.',
    safes: [
      { image: 'keypad-black.jpg', name: 'Compact digital safe', copy: 'Keypad failures and lock-outs.', alt: 'Compact black safe with a digital keypad' },
      { image: 'keypad-tall.jpg', name: 'Upright home safe', copy: 'Bolts that will not draw back.', alt: 'Upright home safe with digital keypad' },
      { image: 'keypad-blue.jpg', name: 'Small keypad safe', copy: 'Forgotten user and master codes.', alt: 'Small blue safe with keypad lock' },
      { image: 'keypad-key.jpg', name: 'Keypad and key safe', copy: 'Lost override keys.', alt: 'Safe with both keypad and key lock' }
    ]
  },
  {
    heading: 'Hotel, guest house and laptop safes',
    description: 'Quiet, tidy work when a guest or staff member is locked out.',
    safes: [
      { image: 'laptop-closed.jpg', name: 'Laptop safe', copy: 'Dead keypads and lost codes.', alt: 'Wide laptop safe with a digital keypad' },
      { image: 'laptop-open.jpg', name: 'Wide drawer safe', copy: 'Reset and ready for the next guest.', alt: 'Open wide drawer safe' }
    ]
  }
];

const otherSafes = [
  'Gun safes',
  'Strongroom and vault doors',
  'Floor safes',
  'Wall safes',
  'Drop and deposit safes',
  'Key cabinets',
  'Antique and imported safes',
  'Safes with no name on them'
];

const commonCallouts = [
  'Forgotten code or combination',
  'Lost or broken key',
  'Flat battery or dead keypad',
  'Handle or bolts jammed',
  'Safe damaged in a break-in',
  'Inherited or second-hand safe'
];

const jobSteps = [
  { title: 'Call us', copy: 'Tell us the make if you can see it, the type of lock and what happened. A photo helps a lot.' },
  { title: 'Proof of ownership', copy: 'Bring or show your ID and proof the safe is yours or that you have authority over it. No proof, no opening.' },
  { title: 'Opening', copy: 'We start with the least damaging method. If drilling is the only way, we tell you before we begin.' },
  { title: 'Put right', copy: 'We reset the code, repair or replace the lock where possible, and test it with you.' }
];

export function SafeOpeningPage() {
  useEffect(() => {
    document.title = 'Safe Opening Specialists | UNLOCKED SA';
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.append(meta);
    }
    meta.content = description;
    let socialTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (!socialTitle) {
      socialTitle = document.createElement('meta');
      socialTitle.setAttribute('property', 'og:title');
      document.head.append(socialTitle);
    }
    socialTitle.content = 'Safe Opening Specialists | UNLOCKED SA';
    let socialDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (!socialDescription) {
      socialDescription = document.createElement('meta');
      socialDescription.setAttribute('property', 'og:description');
      document.head.append(socialDescription);
    }
    socialDescription.content = description;
  }, []);

  return <main className="safe-opening-page">
    <section className="safe-opening-hero" aria-labelledby="safe-opening-title">
      <div className="safe-opening-shell">
        <span className="safe-opening-eyebrow">SAFE OPENING SPECIALISTS</span>
        <h1 id="safe-opening-title">We open all kinds of safes.</h1>
        <p className="safe-opening-lead">Homes, offices, shops, hotels and guest houses.</p>
        <div className="safe-opening-hero-actions">
          <a className="safe-opening-button safe-opening-button-gold" href={phoneLink}>Call {phone}</a>
          <a className="safe-opening-button safe-opening-button-outline" href={catalogueUrl} download>Download catalogue</a>
        </div>
      </div>
    </section>

    <div className="safe-opening-shell safe-opening-content">
      <aside className="safe-opening-warning" aria-labelledby="safe-opening-warning-title">
        <h2 id="safe-opening-warning-title">Locked out? Lost the code? Key gone?</h2>
        <p>Leave the crowbar and grinder alone and call us first. Forcing a safe usually makes the job harder.</p>
      </aside>

      {safeGroups.map((group, index) => <section className="safe-opening-section" key={group.heading} aria-labelledby={`safe-group-${index}`}>
        <div className="safe-opening-section-heading">
          <span className="safe-opening-eyebrow">CATALOGUE OF SAFES WE OPEN</span>
          <h2 id={`safe-group-${index}`}>{group.heading}</h2>
          <p>{group.description}</p>
        </div>
        <div className="safe-opening-grid">
          {group.safes.map(safe => <figure className="safe-opening-card" key={safe.image}>
            <div className="safe-opening-image">
              <img src={safeAsset(safe.image)} alt={safe.alt} loading="lazy" />
            </div>
            <figcaption>
              <h3>{safe.name}</h3>
              <p>{safe.copy}</p>
            </figcaption>
          </figure>)}
        </div>
      </section>)}

      <section className="safe-opening-section safe-opening-info-grid">
        <div className="safe-opening-info-card">
          <div className="safe-opening-section-heading">
            <h2>Also on our bench</h2>
            <p>If it locks and it is not pictured here, ask. Chances are we can help.</p>
          </div>
          <ul>{otherSafes.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="safe-opening-info-card">
          <div className="safe-opening-section-heading">
            <h2>Common call-outs</h2>
            <p>The problems we are asked about most often come down to these.</p>
          </div>
          <ul>{commonCallouts.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="safe-opening-section" aria-labelledby="safe-opening-process">
        <div className="safe-opening-section-heading">
          <h2 id="safe-opening-process">How a job goes</h2>
        </div>
        <ol className="safe-opening-steps">
          {jobSteps.map((step, index) => <li key={step.title}>
            <span className="safe-opening-step-number">0{index + 1}</span>
            <div><h3>{step.title}</h3><p>{step.copy}</p></div>
          </li>)}
        </ol>
      </section>

      <section className="safe-opening-contact" id="safe-opening-contact" aria-labelledby="safe-opening-contact-title">
        <div>
          <span className="safe-opening-eyebrow">UNLOCKED SA</span>
          <h2 id="safe-opening-contact-title">Speak to us</h2>
          <p>Area we cover: Fontainebleau, Randburg</p>
        </div>
        <div className="safe-opening-contact-actions">
          <a className="safe-opening-button safe-opening-button-gold" href={phoneLink}>Phone: {phone}</a>
          <a className="safe-opening-button safe-opening-button-outline" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp: {phone}</a>
        </div>
      </section>
    </div>
  </main>;
}
