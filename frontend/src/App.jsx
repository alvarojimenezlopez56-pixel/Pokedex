import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Sun, Moon, Swords, Trash2, Zap, Shield, Trophy, Activity, Target } from 'lucide-react';
import './index.css';

const typeGradients = {
  normal: 'var(--grad-normal)',
  fuego: 'var(--grad-fuego)',
  agua: 'var(--grad-agua)',
  eléctrico: 'var(--grad-eléctrico)',
  planta: 'var(--grad-planta)',
  hielo: 'var(--grad-hielo)',
  lucha: 'var(--grad-lucha)',
  veneno: 'var(--grad-veneno)',
  tierra: 'var(--grad-tierra)',
  volador: 'var(--grad-volador)',
  psíquico: 'var(--grad-psíquico)',
  bicho: 'var(--grad-bicho)',
  roca: 'var(--grad-roca)',
  fantasma: 'var(--grad-fantasma)',
  dragón: 'var(--grad-dragón)',
  siniestro: 'var(--grad-siniestro)',
  acero: 'var(--grad-acero)',
  hada: 'var(--grad-hada)',
};

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDark, setIsDark] = useState(false);

  // Battle Simulator State
  const [attacker, setAttacker] = useState(null);
  const [defender, setDefender] = useState(null);
  const [battleResult, setBattleResult] = useState('');

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/pokemon');
        setPokemon(response.data);
        setFilteredPokemon(response.data);
        setLoading(false);
      } catch (err) {
        setError('Error al conectar con la base de datos.');
        setLoading(false);
      }
    };
    fetchPokemon();
  }, []);

  useEffect(() => {
    let result = [...pokemon];
    if (searchTerm) {
      result = result.filter(p =>
        p.nombre.toLowerCase().includes(searchTerm) ||
        p.tipo_principal.toLowerCase().includes(searchTerm)
      );
    }
    result.sort((a, b) => {
      if (sortBy === 'nombre') return a.nombre.localeCompare(b.nombre);
      if (sortBy === 'id') return a.id - b.id;
      return b[sortBy] - a[sortBy];
    });
    setFilteredPokemon(result);
  }, [pokemon, searchTerm, sortBy]);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.body.classList.toggle('dark-mode');
  };

  const selectForBattle = (p) => {
    if (!attacker) setAttacker(p);
    else if (!defender && p.id !== attacker.id) setDefender(p);
    setBattleResult('');
  };

  const clearBattle = () => {
    setAttacker(null);
    setDefender(null);
    setBattleResult('');
  };

  const runSimulation = () => {
    if (!attacker || !defender) return;

    // Detailed logic simulation
    const scoreA = (attacker.ataque * 0.6) + (attacker.defensa * 0.2) + (attacker.velocidad * 0.2) + (attacker.nivel * 0.1);
    const scoreB = (defender.ataque * 0.6) + (defender.defensa * 0.2) + (defender.velocidad * 0.2) + (defender.nivel * 0.1);

    if (scoreA > scoreB) setBattleResult(`🏅 ¡${attacker.nombre} domina el combate!`);
    else if (scoreB > scoreA) setBattleResult(`🏅 ¡${defender.nombre} surge victorioso!`);
    else setBattleResult('⚖️ ¡Es un empate legendario!');
  };

  if (loading) return (
    <div className="loader-container">
      <div className="loader"></div>
      <p style={{ marginTop: '1rem', fontWeight: 600 }}>Cargando Pokédex...</p>
    </div>
  );

  return (
    <div className="container">
      <nav className="sidebar">
        <div className="sidebar-item" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Zap size={24} />
          <span className="sidebar-tooltip">INICIO</span>
        </div>
        <div className="sidebar-item" onClick={() => document.querySelector('.battle-section').scrollIntoView({ behavior: 'smooth' })}>
          <Swords size={24} />
          <span className="sidebar-tooltip">ARENA</span>
        </div>
        <div className="sidebar-item" onClick={() => document.querySelector('.search-filter-container').scrollIntoView({ behavior: 'smooth' })}>
          <Search size={24} />
          <span className="sidebar-tooltip">POKÉDEX</span>
        </div>
        <div className="sidebar-item" onClick={toggleTheme}>
          {isDark ? <Sun size={24} /> : <Moon size={24} />}
          <span className="sidebar-tooltip">TEMA</span>
        </div>
      </nav>

      <button className="theme-toggle" onClick={toggleTheme}>
        {isDark ? <Sun size={32} /> : <Moon size={32} />}
      </button>

      <header>
        <h1>Pokédex Pro</h1>
        <p className="subtitle">LUCIDE TRAINER INTERFACE</p>
      </header>

      {/* Battle Simulator Section */}
      <section className="battle-section">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 800 }}>
          <Swords size={36} color="var(--primary)" style={{ marginRight: '15px' }} />
          BATTLE ARENA
        </h2>

        <div className="battle-arena">
          <div className={`battle-slot ${attacker ? 'occupied' : ''}`}>
            {attacker ? (
              <>
                <div className="pokemon-image-container" style={{ background: 'transparent' }}>
                  <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${attacker.id}.png`} alt={attacker.nombre} />
                </div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '1rem' }}>{attacker.nombre}</h3>
                <span className="type-badge" style={{ background: typeGradients[attacker.tipo_principal.toLowerCase()] }}>{attacker.tipo_principal}</span>
              </>
            ) : <Activity size={60} opacity={0.3} />}
          </div>

          <div className="vs-badge">VS</div>

          <div className={`battle-slot ${defender ? 'occupied' : ''}`}>
            {defender ? (
              <>
                <div className="pokemon-image-container" style={{ background: 'transparent' }}>
                  <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${defender.id}.png`} alt={defender.nombre} />
                </div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '1rem' }}>{defender.nombre}</h3>
                <span className="type-badge" style={{ background: typeGradients[defender.tipo_principal.toLowerCase()] }}>{defender.tipo_principal}</span>
              </>
            ) : <Target size={60} opacity={0.3} />}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <button className="simulate-btn" onClick={runSimulation} disabled={!attacker || !defender}>
            <Trophy size={20} style={{ marginRight: '10px' }} />
            Simular Combate
          </button>
          <button
            className="simulate-btn"
            style={{ background: 'var(--text-muted)', boxShadow: 'none', padding: '1.5rem' }}
            onClick={clearBattle}
          >
            <Trash2 size={24} />
          </button>
        </div>

        <div style={{ textAlign: 'center' }}>
          {battleResult && <div className="battle-result">{battleResult}</div>}
        </div>
      </section>

      {/* Control Bar */}
      <div className="search-filter-container">
        <div className="search-container">
          <Search className="search-icon" size={28} />
          <input
            type="text" className="search-input" placeholder="Busca tu Pokémon (nombre o tipo)..."
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm('')}>
              <Trash2 size={20} />
            </button>
          )}
        </div>

        <div className="filter-group">
          <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="id">N° POKÉDEX</option>
            <option value="nombre">NOMBRE (A-Z)</option>
            <option value="ataque">FUERZA BRUTA</option>
            <option value="defensa">RESISTENCIA</option>
            <option value="velocidad">VELOCIDAD</option>
          </select>
          <div className="results-count">
            {filteredPokemon.length} {filteredPokemon.length === 1 ? 'Pokémon' : 'Pokémon encontrados'}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="pokemon-grid">
        {filteredPokemon.map((p) => (
          <div
            key={p.id}
            className={`pokemon-card ${attacker?.id === p.id || defender?.id === p.id ? 'selected-for-battle' : ''}`}
            onClick={() => selectForBattle(p)}
          >
            <span className="pokemon-id">#{String(p.id).padStart(3, '0')}</span>
            <div className="pokemon-image-container">
              <img className="pokemon-image" src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`} alt={p.nombre} />
            </div>

            <h2 className="pokemon-name" style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{p.nombre}</h2>

            <div className="pokemon-types">
              <span className="type-badge" style={{ background: typeGradients[p.tipo_principal.toLowerCase()] || '#666' }}>
                {p.tipo_principal}
              </span>
            </div>

            <div className="pokemon-stats">
              <div className="stat">
                <span className="stat-label"><Zap size={14} /> ATA</span>
                <span className="stat-value">{p.ataque}</span>
              </div>
              <div className="stat-bar-container">
                <div className="stat-bar-fill" style={{ width: `${Math.min(100, (p.ataque / 200) * 100)}%` }}></div>
              </div>

              <div className="stat">
                <span className="stat-label"><Shield size={14} /> DEF</span>
                <span className="stat-value">{p.defensa}</span>
              </div>
              <div className="stat-bar-container">
                <div className="stat-bar-fill" style={{ width: `${Math.min(100, (p.defensa / 200) * 100)}%`, background: 'var(--secondary)' }}></div>
              </div>

              <div className="stat">
                <span className="stat-label"><Activity size={14} /> VEL</span>
                <span className="stat-value">{p.velocidad}</span>
              </div>
              <div className="stat-bar-container">
                <div className="stat-bar-fill" style={{ width: `${Math.min(100, (p.velocidad / 200) * 100)}%`, background: '#10B981' }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
