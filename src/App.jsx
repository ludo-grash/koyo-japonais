import React, { useMemo, useState } from 'react';
import lessons from './data/lessons.json';
import { useSpeech } from './hooks/useSpeech';
import './styles.css';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showRomaji, setShowRomaji] = useState(true);
  const [showDetails, setShowDetails] = useState(false);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('koyo_completed') || '[]');
    } catch {
      return [];
    }
  });

  const {
    voices,
    femaleVoiceURI,
    maleVoiceURI,
    setFemaleVoiceURI,
    setMaleVoiceURI,
    speak
  } = useSpeech();

  const lesson = lessons[currentIndex];

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const toggleCompleted = (id) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem('koyo_completed', JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <h1>Kōyō Japonais</h1>
          <p className="subtitle">Micro-leçons • Répétition intégrée</p>
        </div>
        <div className="topbar-actions">
          <button type="button" onClick={() => setShowRomaji((v) => !v)}>
            {showRomaji ? 'Masquer rōmaji' : 'Afficher rōmaji'}
          </button>
          <button type="button" onClick={() => setShowVoiceSettings((v) => !v)}>
            Voix ({voices.length})
          </button>
        </div>
      </header>

      {showVoiceSettings && (
        <section className="panel voice-panel">
          <h2>Voix système japonaises (TTS)</h2>
          <p className="muted">
            Fournies par ton OS/navigateur. Si la liste est vide, installe une voix japonaise dans les paramètres système.
          </p>
          <div className="voice-grid">
            <label>
              Voix A (féminine)
              <select value={femaleVoiceURI} onChange={(e) => setFemaleVoiceURI(e.target.value)}>
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>
            <label>
              Voix B (masculine)
              <select value={maleVoiceURI} onChange={(e) => setMaleVoiceURI(e.target.value)}>
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>
      )}

      <nav className="lesson-strip" aria-label="Liste des leçons">
        {lessons.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={[
              'chip',
              idx === currentIndex ? 'active' : '',
              item.type === 'review' ? 'review' : '',
              completedSet.has(item.id) ? 'done' : ''
            ].join(' ')}
            onClick={() => {
              setCurrentIndex(idx);
              setShowDetails(false);
            }}
          >
            {item.id}
          </button>
        ))}
      </nav>

      <main className="panel lesson-card">
        <div className="lesson-header">
          <div>
            <span className="badge">
              Unité {lesson.unit} • {lesson.type === 'review' ? 'Révision' : 'Dialogue court'}
            </span>
            <h2>
              {lesson.id} — {lesson.title}
            </h2>
            <p className="pattern">{lesson.targetPattern}</p>
          </div>
          <button
            type="button"
            className={completedSet.has(lesson.id) ? 'primary done-btn' : 'primary'}
            onClick={() => toggleCompleted(lesson.id)}
          >
            {completedSet.has(lesson.id) ? 'Acquis ✓' : 'Marquer acquis'}
          </button>
        </div>

        <div className="meta-row">
          <div>
            <strong>Nouveau :</strong>{' '}
            {lesson.newTokens.length ? lesson.newTokens.join(' · ') : 'Aucun (révision)'}
          </div>
          <div>
            <strong>Recyclage :</strong>{' '}
            {lesson.recycledFrom.length ? lesson.recycledFrom.join(', ') : 'Début'}
          </div>
        </div>

        <div className="drill-box">
          <div>
            <div className="label">Répétition à voix haute</div>
            <div className="jp">{lesson.drillLine.jp}</div>
            {showRomaji && <div className="romaji">{lesson.drillLine.romaji}</div>}
            <div className="fr">{lesson.drillLine.fr}</div>
          </div>
          <button type="button" onClick={() => speak(lesson.drillLine.jp, lesson.drillLine.speaker)}>
            Écouter
          </button>
        </div>

        <div className="dialogue-list">
          {lesson.lines.map((line, i) => (
            <div key={i} className="line-row">
              <span className="speaker">{line.speaker}</span>
              <div className="line-content">
                <div className="jp">{line.jp}</div>
                {showRomaji && <div className="romaji">{line.romaji}</div>}
                <div className="fr">{line.fr}</div>
              </div>
              <button type="button" onClick={() => speak(line.jp, line.speaker)}>
                Lire
              </button>
            </div>
          ))}
        </div>

        <div className="accordion">
          <button type="button" onClick={() => setShowDetails((d) => !d)}>
            {showDetails ? 'Masquer les détails' : 'Voir les détails (grammaire & culture)'}
          </button>
          {showDetails && (
            <div className="details-body">
              <p><strong>Grammaire :</strong> {lesson.details.grammar}</p>
              <p><strong>Culture :</strong> {lesson.details.culture}</p>
            </div>
          )}
        </div>

        <div className="footer-nav">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          >
            ← Précédente
          </button>
          <span>
            {currentIndex + 1} / {lessons.length}
          </span>
          <button
            type="button"
            disabled={currentIndex === lessons.length - 1}
            onClick={() => setCurrentIndex((i) => Math.min(lessons.length - 1, i + 1))}
          >
            Suivante →
          </button>
        </div>
      </main>
    </div>
  );
}
