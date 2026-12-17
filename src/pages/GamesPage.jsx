import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { gamesContent } from '../content/games';
import SeoHead from '../components/SeoHead';
import BoardSvg from '../components/BoardSvg';
import './GamesPage.css';

export default function GamesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const validIds = gamesContent.map((g) => g.id);
  const [activeId, setActiveId] = useState(
    validIds.includes(initialTab) ? initialTab : gamesContent[0].id
  );

  useEffect(() => {
    if (initialTab && validIds.includes(initialTab)) {
      setActiveId(initialTab);
    }
  }, [initialTab]);

  const activeGame = gamesContent.find((g) => g.id === activeId) || gamesContent[0];

  const handleSelect = (id) => {
    setActiveId(id);
    setSearchParams({ tab: id }, { replace: true });
  };

  return (
    <section className="section">
      <SeoHead
        title="Games & Rules"
        description="Setup, rules, and goals for Chess, Draughts (Checkers), Nine Men's Morris, and Ludo in the Wooden Game Book."
        path="/games"
      />

      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Four classic games</span>
          <h1>Games &amp; Rules</h1>
          <hr className="gold-divider" />
          <p className="section-lead">
            Select a game below to see which board page it uses, how to set up the pieces, and how to play.
          </p>
        </div>

        <div className="games-tabs" role="tablist" aria-label="Choose a game">
          {gamesContent.map((game) => {
            const isSelected = game.id === activeId;
            return (
              <button
                key={game.id}
                id={`tab-${game.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${game.id}`}
                className={`game-tab-btn ${isSelected ? 'active' : ''}`}
                onClick={() => handleSelect(game.id)}
              >
                {game.name}
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${activeGame.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeGame.id}`}
          className="card game-panel"
        >
          <div className="game-panel-header">
            <div className="game-panel-board">
              <BoardSvg gameId={activeGame.id} />
            </div>
            <div>
              <h2>{activeGame.name}</h2>
              <div className="game-facts">
                <span className="meta-pill">{activeGame.players}</span>
                <span className="meta-pill">{activeGame.board}</span>
                <span className="meta-pill">{activeGame.pieces}</span>
              </div>
            </div>
          </div>

          <div className="game-rules-grid">
            <div className="rule-block">
              <h3>Setup</h3>
              <ol>
                {activeGame.setup.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="rule-block">
              <h3>How to play</h3>
              <ol>
                {activeGame.howToPlay.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="goal-box">
            <h3>Goal</h3>
            <p>{activeGame.goal}</p>
          </div>

          <div className="game-panel-footer">
            <Link to="/order" className="btn btn-primary">
              Order the book
            </Link>
            <Link to="/manual" className="btn btn-secondary">
              Download user manual
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
