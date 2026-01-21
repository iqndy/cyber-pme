import React from 'react';
import './App.css'; // Important : ça importe le design qu'on vient de faire

function App() {
  return (
    <div className="App">
      {/* HEADER */}
      <header className="app-header">
        <div className="logo">
          <span>🛡️</span> Cyber-PME
        </div>
        <button className="btn-login">
          Se connecter
        </button>
      </header>

      {/* MAIN HERO SECTION */}
      <main className="hero-section">
        <h2 className="hero-title">
          La cybersécurité <span style={{color: 'var(--accent-color)'}}>simple</span> pour les PME.
        </h2>
        <p className="hero-subtitle">
          Protégez votre entreprise des menaces numériques en 10 minutes par jour.
        </p>
        
        <button className="btn-cta">
          Commencer l'audit gratuit →
        </button>

        {/* GRILLE DES MODULES */}
        <div className="modules-grid">
          
          {/* Module 1 */}
          <div className="module-card">
            <span className="module-icon">🔑</span>
            <h3>Mots de passe robustes</h3>
            <p>Apprenez les règles d'or pour sécuriser vos accès en entreprise.</p>
          </div>

          {/* Module 2 */}
          <div className="module-card">
            <span className="module-icon">🎣</span>
            <h3>Détecter le Phishing</h3>
            <p>Entraînez-vous à repérer les emails et liens frauduleux.</p>
          </div>

          {/* Module 3 (SOS) - Note la classe spéciale "sos-card" */}
          <div className="module-card sos-card">
            <span className="module-icon">🚨</span>
            <h3>SOS Urgence Cyber</h3>
            <p>Vous pensez être attaqué ? Voici les réflexes immédiats.</p>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
