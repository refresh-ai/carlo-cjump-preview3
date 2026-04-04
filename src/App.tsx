import { useState } from 'react';
import './index.css'

function ReactFaqItem({ title, children }: { title: string, children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="faq-item">
      <div className="faq-header" onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <span className={`faq-icon ${isOpen ? 'open' : ''}`}>+</span>
      </div>
      <div className={`faq-content-grid ${isOpen ? 'open' : ''}`}>
        <div className="faq-content-inner">
          <div className="faq-content">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-wrapper">
      {/* ATMOSPHERIC BACKGROUND EFFECTS */}
      <div className="ambient-orb ambient-blue" style={{ top: '0', left: '-15%', width: '40%', height: '800px', opacity: 0.15 }}></div>
      <div className="ambient-orb ambient-red" style={{ top: '30%', right: '-10%', width: '40%', height: '800px', opacity: 0.12 }}></div>
      <div className="ambient-orb ambient-blue" style={{ top: '60%', left: '-15%', width: '45%', height: '900px', opacity: 0.1 }}></div>
      <div className="ambient-orb ambient-red" style={{ top: '85%', right: '-15%', width: '50%', height: '1000px', opacity: 0.12 }}></div>

      <main>
        {/* HERO SECTION */}
        <section className="section hero">
          <div className="hero-glow"></div>
          <div className="container">
            <div className="hero-content">
              <h1 className="heading-hero" style={{ textTransform: 'none' }}>
                Mehr Sprungkraft und Explosivität –<br/>
                <span className="text-blue">mit einem Plan wie im Leistungssport</span>
              </h1>
              <p className="paragraph text-white-70" style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
                Trainiere nicht wie alle anderen – trainiere wie ein echter Athlet. Mit einem klaren Plan, persönlicher Betreuung und Training, das zu dir passt und dich wirklich nach vorne bringt.
              </p>
              <a href="#pay" className="btn btn-primary" style={{ fontSize: '1.25rem', padding: '1.2rem 3rem' }}>
                Jetzt CJump-Athlet werden
              </a>
              <p style={{ marginTop: '0.75rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>
                Mehr Sprungkraft oder Geld zurück. Kein Risiko.
              </p>
              
              <div style={{ marginTop: '4rem', position: 'relative' }}>
                <video 
                  width="100%" 
                  height="auto" 
                  controls 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  poster="/CJ_Images/CJ_BLUE_16-9_Texture.png"
                  style={{ borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                >
                  {/* Platzhalter-Video oder finales Video hier eintragen */}
                  <source src="https://api-files.sproutvideo.com/file/a791d4b11815ebc32e/05b4348263009cde/1080.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* TIPS SECTION */}
        <section className="section section-dark">
          <div className="container text-center">
            <h2 className="heading-section">So wirst du wirklich besser.</h2>
            <div className="accent-line"></div>
            <p className="paragraph text-white-70">
              Ein klarer Plan, persönliche Betreuung und Tools aus dem Leistungssport – statt planlos zu trainieren und auf Zufall zu hoffen.
            </p>
            
            <div className="grid-3">
              <div className="card">
                <div className="card-icon">🎮</div>
                <h3 className="heading-card">Kein Standard – dein Plan</h3>
                <p className="text-white-70">
                  Kein Copy-Paste-PDF, sondern ein klarer Plan, der zu dir passt – wie im 
                  Karrieremodus auf der Konsole: Wir entwickeln DICH Schritt für Schritt, basierend 
                  auf deinem aktuellen Level, deinen Schwächen und deinen Zielen.
                </p>
              </div>
              <div className="card">
                <div className="card-icon">🏆</div>
                <h3 className="heading-card">Plattform wie im Leistungssport</h3>
                <p className="text-white-70">
                  Du trainierst über eine Premium-Plattform, die auch von Teams wie den Oklahoma 
                  City Thunder, Denver Nuggets, Tampa Bay Buccaneers und FC Arsenal genutzt 
                  wird.
                </p>
              </div>
              <div className="card">
                <div className="card-icon">⚡</div>
                <h3 className="heading-card">Für Athleten, die es ernst meinen</h3>
                <p className="text-white-70">
                  Das ist kein Programm für nebenbei – sondern für alle, die wirklich besser werden 
                  wollen und bereit sind, dafür zu arbeiten.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA BEREICH */}
        <section className="section text-center" style={{ padding: '4rem 0' }}>
          <div className="container">
            <a href="#pay" className="btn btn-primary" style={{ fontSize: '1.25rem', padding: '1.2rem 3rem' }}>
              Jetzt CJump-Athlet werden
            </a>
            <p style={{ marginTop: '0.75rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>
              Direkter Zugang nach Anmeldung
            </p>
          </div>
        </section>

        {/* ABOUT COACH SECTION */}
        <section className="section section-dark">
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
              <div style={{ flex: '1 1 400px', position: 'relative' }}>
                <div className="accent-glow" style={{ position: 'absolute', width: '100%', height: '100%', background: 'radial-gradient(circle, var(--color-blue) 0%, transparent 60%)', opacity: 0.15, top: 0, left: 0, zIndex: 0 }}></div>
                <img 
                  src="/CJ_Images/SPRUNGKRAFT_COACH.png" 
                  alt="Carlo Jeremiah" 
                  style={{ width: '100%', position: 'relative', zIndex: 1, borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop';
                  }}
                />
              </div>
              <div style={{ flex: '1 1 500px' }}>
                <h2 className="heading-section" style={{ textTransform: 'none' }}>Über 3 Meter Sprunghöhe.<br/>Auch mit über 30.</h2>
                <div className="accent-line" style={{ margin: '1rem 0 2rem 0' }}></div>
                <p className="paragraph text-white-70" style={{ margin: '0 0 2rem 0' }}>
                  Ich trainiere nicht einfach nur – ich arbeite nach einem klaren Plan. Alles, was du hier bekommst, basiert auf echtem Training, messbarem Fortschritt und Erfahrung aus der Praxis.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h3 className="heading-card" style={{ color: 'var(--color-blue)' }}>• 100,5 cm Sprunghöhe</h3>
                    <p className="text-white-70">Messbare Leistung statt Theorie</p>
                  </div>
                  <div>
                    <h3 className="heading-card" style={{ color: 'var(--color-blue)' }}>• Explosiv mit 30+</h3>
                    <p className="text-white-70">Kein Zufall – sondern strukturiertes Training</p>
                  </div>
                  <div>
                    <h3 className="heading-card" style={{ color: 'var(--color-blue)' }}>• Plan statt Chaos</h3>
                    <p className="text-white-70">Klare Progression, echte Entwicklung</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="section">
          <div className="container text-center">
            <h2 className="heading-section">Stimmen der Athleten</h2>
            <div className="accent-line"></div>
            <div className="grid-3" style={{ marginTop: '3rem' }}>
              {/* Testimonial 1 */}
              <div className="card" style={{ padding: '1.5rem' }}>
                <video 
                  width="100%" 
                  height="250px" 
                  controls 
                  poster="/CJ_Images/CJ_BLACK_Rounded-Square.png"
                  style={{ borderRadius: '12px', objectFit: 'cover', marginBottom: '1rem', backgroundColor: '#000' }}
                >
                  <source src="#" type="video/mp4" />
                </video>
                <div style={{ textAlign: 'left' }}>
                  <h3 className="heading-card" style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Name Athlet 1</h3>
                  <div className="text-blue" style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Basketball</div>
                  <p className="text-white-70" style={{ fontSize: '0.95rem' }}>Ergebnis: +10cm Sprungkraft nach 8 Wochen. Konnte erste Ingame-Dunks landen.</p>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="card" style={{ padding: '1.5rem' }}>
                <video 
                  width="100%" 
                  height="250px" 
                  controls 
                  poster="/CJ_Images/CJ_BLACK_Rounded-Square.png"
                  style={{ borderRadius: '12px', objectFit: 'cover', marginBottom: '1rem', backgroundColor: '#000' }}
                >
                  <source src="#" type="video/mp4" />
                </video>
                <div style={{ textAlign: 'left' }}>
                  <h3 className="heading-card" style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Name Athlet 2</h3>
                  <div className="text-blue" style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Volleyball</div>
                  <p className="text-white-70" style={{ fontSize: '0.95rem' }}>Ergebnis: Keine Knieprobleme mehr, höherer Block und deutlich spritziger.</p>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="card" style={{ padding: '1.5rem' }}>
                <video 
                  width="100%" 
                  height="250px" 
                  controls 
                  poster="/CJ_Images/CJ_BLACK_Rounded-Square.png"
                  style={{ borderRadius: '12px', objectFit: 'cover', marginBottom: '1rem', backgroundColor: '#000' }}
                >
                  <source src="#" type="video/mp4" />
                </video>
                <div style={{ textAlign: 'left' }}>
                  <h3 className="heading-card" style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Name Athlet 3</h3>
                  <div className="text-blue" style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Leichtathletik</div>
                  <p className="text-white-70" style={{ fontSize: '0.95rem' }}>Ergebnis: Schnellerer Antritt und persönliche Bestzeit nach Programmabschluss.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pay" className="section section-dark">
          <div className="hero-glow" style={{ background: 'radial-gradient(circle, rgba(39,98,214,0.15) 0%, rgba(0,0,0,0) 70%)' }}></div>
          <div className="container text-center">
            <h2 className="heading-section">Werde der Athlet, der du sein willst.</h2>
            <p className="paragraph text-white-70" style={{ marginBottom: '3rem' }}>
              Ein klares Coaching, persönliche Betreuung und echter Fortschritt – für Athleten, die nicht länger planlos trainieren wollen.
            </p>
            
            <div className="pricing">
              <div style={{ textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }} className="text-blue">
                CJump-Coaching
              </div>
              <div className="pricing-price">€ 99 <span style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.6)' }}>/ Monat</span></div>
              
              <ul className="pricing-list text-white-70">
                <li>Individueller Trainingsplan – abgestimmt auf dein Level und dein Ziel</li>
                <li>Training über TeamBuildr – die Plattform, die auch Profiteams nutzen</li>
                <li>Laufende Anpassung – damit du konstant Fortschritte machst</li>
                <li>Videoanalyse (Sprung, Kraft, Sprint) – du siehst, was du verbessern musst</li>
                <li>Du trackst deinen Fortschritt wie im Videospiel – messbar, sichtbar, real</li>
                <li>Austausch mit anderen CJump Athleten – Motivation, Vergleich und Push</li>
                <li>Direkter Support – echte Antworten, kein Rätselraten</li>
                <li>Klare Struktur – du weißt jeden Tag genau, was zu tun ist und warum</li>
                <li>Fokus auf Leistung – mehr Sprungkraft, weniger Verletzungen</li>
                <li>Mehr Sprungkraft oder Geld zurück</li>
              </ul>
              
              <div style={{ marginTop: '2rem' }}>
                <button className="btn btn-primary" style={{ width: '100%', fontSize: '1.25rem', padding: '1.2rem' }}>
                  Jetzt CJump-Athlet werden
                </button>
                <p style={{ marginTop: '0.75rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>
                  Direkter Zugang nach Anmeldung
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="section">
          <div className="container text-center">
            <h2 className="heading-section">FAQ</h2>
            <div className="accent-line"></div>
            <div className="faq-container" style={{ marginTop: '3rem' }}>
              
              <ReactFaqItem title="Für wen ist CJump Coaching geeignet?">
                <p>Für alle, die höher springen, explosiver werden und echten Fortschritt sehen wollen.<br/>Egal ob Anfänger oder fortgeschritten – wenn du bereit bist, richtig zu trainieren, passt es.</p>
              </ReactFaqItem>

              <ReactFaqItem title="Brauche ich spezielles Equipment?">
                <p><strong>Nein.</strong><br/>Egal ob Home Gym, Kurzhanteln oder voll ausgestattetes Fitnessstudio – dein Plan wird darauf angepasst.</p>
              </ReactFaqItem>

              <ReactFaqItem title="Ich habe nur ein paar Trainingseinheiten pro Woche – reicht das?">
                <p><strong>Ja.</strong><br/>Dein Training wird an deinen Alltag angepasst, damit du trotzdem Fortschritte machst.</p>
              </ReactFaqItem>

              <ReactFaqItem title="Kann ich das Training während der Saison machen?">
                <p><strong>Ja.</strong><br/>Intensität und Umfang werden so angepasst, dass du leistungsfähig bleibst und dich nicht kaputt trainierst.</p>
              </ReactFaqItem>

              <ReactFaqItem title="Ich bin älter – kann ich trotzdem Fortschritte machen?">
                <p><strong>Ja.</strong><br/>Ich selbst bin über 30 und mache weiterhin Fortschritte. Explosivität lässt sich trainieren, wenn man es richtig angeht.</p>
              </ReactFaqItem>

              <ReactFaqItem title="Trainiere ich alleine oder mit anderen?">
                <p><strong>Du bist Teil von CJump.</strong><br/>Du trainierst über TeamBuildr – eine Plattform, die auch Profiteams nutzen. Du siehst deinen Fortschritt und kannst dich mit anderen Athleten austauschen.</p>
              </ReactFaqItem>

              <ReactFaqItem title="Funktioniert das auch international?">
                <p><strong>Ja.</strong><br/>Alles läuft online – du kannst von überall teilnehmen.</p>
              </ReactFaqItem>

              <ReactFaqItem title="Kann ich jederzeit kündigen?">
                <p><strong>Ja.</strong><br/>Du kannst dein Abo jederzeit beenden.</p>
              </ReactFaqItem>

              <ReactFaqItem title="Gibt es eine Garantie?">
                <p><strong>Ja, wir haben zwei Garantien:</strong></p>
                <p style={{ marginTop: '1rem' }}><strong>1. Mehr Sprungkraft oder Geld zurück</strong><br/>Du wirst innerhalb eines Monats höher springen – oder wir erstatten dir dein Geld.</p>
                <p style={{ marginTop: '1rem' }}><strong>2. Weniger Knieschmerzen oder Geld zurück</strong><br/>Wenn du Knieschmerzen hast, werden sich deine Werte im „Morning Knee Pain Test“ innerhalb einer Woche verbessern – oder wir erstatten dir dein Geld.</p>
                
                <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: '#0e0f12', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <p style={{ fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-white)', textTransform: 'uppercase' }}>Voraussetzungen:</p>
                  <ul style={{ listStyleType: 'disc' }}>
                    <li>Die erste Garantie gilt nur für Athleten ohne Verletzungen, die nicht mitten in der Saison sind und weniger als 2 Jahre Trainingserfahrung haben.</li>
                    <li>Vor deinem ersten Training musst du ein Video aufnehmen, in dem du deine Sprunghöhe korrekt misst.</li>
                    <li>Nach einem Monat musst du erneut ein Video aufnehmen – unter gleichen Bedingungen.</li>
                    <li>Du musst alle vorgegebenen Workouts im entsprechenden Zeitraum zu 100 % absolvieren.</li>
                    <li>Für die Knie-Garantie gilt: Du setzt alle Übungen korrekt und vollständig um.</li>
                  </ul>
                </div>
              </ReactFaqItem>

            </div>
          </div>
        </section>
      </main>

      <footer className="section-dark" style={{ padding: '3rem 0', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
            <a href="#impressum" style={{ color: 'var(--color-white-70)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-white-70)'}>Impressum</a>
            <a href="#datenschutz" style={{ color: 'var(--color-white-70)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-white-70)'}>Datenschutz</a>
            <a href="#agb" style={{ color: 'var(--color-white-70)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-white-70)'}>AGB (inkl. Coaching + Kündigung + Garantie-Regeln + Haftungsausschluss)</a>
            <a href="#widerruf" style={{ color: 'var(--color-white-70)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-white-70)'}>Widerruf</a>
          </div>
          <h2 className="logo" style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>CJ<span className="text-blue"> TRAINING</span></h2>
          <p className="text-white-70" style={{ fontSize: '0.8rem' }}>© 2026 Carlo Jeremiah. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
