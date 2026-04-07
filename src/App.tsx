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
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1000;
    let start: number | null = null;

    window.requestAnimationFrame(function step(timestamp) {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function for smooth stop
      const ease = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      
      window.scrollTo(0, startPosition + distance * ease(percentage));
      
      if (progress < duration) {
        window.requestAnimationFrame(step);
      }
    });
  };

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
          <div className="container" style={{ maxWidth: '1400px', padding: '0 2rem' }}>
            <div className="hero-content" style={{ maxWidth: '100%', width: '100%' }}>
              <img 
                src="/CJ_Images/CJ_2.png" 
                alt="CJ Training Logo" 
                style={{ height: '100px', width: 'auto', marginBottom: '2rem' }}
              />
              <h1 className="heading-hero" style={{ 
                textTransform: 'none', 
                fontSize: 'clamp(1.5rem, 4.2vw, 4rem)',
                lineHeight: '1.1',
                margin: '0 auto 2rem auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <span style={{ whiteSpace: 'nowrap' }}>Mehr Sprungkraft und Explosivität –</span>
                <span className="text-blue" style={{ whiteSpace: 'nowrap' }}>mit einem Plan wie im Leistungssport</span>
              </h1>
              <p className="paragraph text-white-70" style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
                Trainiere nicht wie alle anderen – trainiere wie ein echter Athlet. Mit einem klaren Plan, persönlicher Betreuung und Training, das zu dir passt und dich wirklich nach vorne bringt.
              </p>
              <a 
                href="#pay" 
                className="btn btn-primary" 
                style={{ fontSize: '1.25rem', padding: '1.2rem 3rem' }}
                onClick={(e) => scrollToSection(e, 'pay')}
              >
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
            <a 
              href="#pay" 
              className="btn btn-primary" 
              style={{ fontSize: '1.25rem', padding: '1.2rem 3rem' }}
              onClick={(e) => scrollToSection(e, 'pay')}
            >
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
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', marginBottom: '1.5rem' }}>
            <a href="#impressum" style={{ color: 'var(--color-white-70)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-white-70)'}>Impressum</a>
            <a href="#datenschutz" style={{ color: 'var(--color-white-70)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-white-70)'}>Datenschutz</a>
            <a href="#agb" style={{ color: 'var(--color-white-70)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-white-70)'}>AGB</a>
            <a href="#widerruf" style={{ color: 'var(--color-white-70)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-white-70)'}>Widerruf</a>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <a href="https://www.tiktok.com/@cjump.training" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.4)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.36-.54.38-.89.98-1.01 1.64-.13.64.01 1.35.35 1.9.34.56.9.94 1.53 1.05.62.11 1.28-.03 1.83-.34.33-.2.6-.53.74-.88.16-.41.17-.85.17-1.28.02-3.26-.06-6.52-.02-9.78z"/></svg>
            </a>
            <a href="https://www.instagram.com/cjump.training" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.4)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://www.youtube.com/@cjump.training" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.4)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-white)'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
          <img 
            src="/CJ_Images/CJ_2.png" 
            alt="CJ Training Logo" 
            style={{ height: '70px', width: 'auto', marginBottom: '1.5rem', opacity: 0.9 }}
          />
          <h2 className="logo" style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>CJ<span className="text-blue"> TRAINING</span></h2>
          <p className="text-white-70" style={{ fontSize: '0.8rem' }}>© 2026 Carlo Jeremiah. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
