import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Sun, Moon, Swords, Trash2, Zap, Shield, Trophy, Activity, Target, ArrowLeftRight, RefreshCw, Users } from 'lucide-react';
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

const getPokeImage = (p) => {
  const dex = {
    'Bulbasaur': 1, 'Ivysaur': 2, 'Venusaur': 3,
    'Charmander': 4, 'Charmeleon': 5, 'Charizard': 6,
    'Squirtle': 7, 'Wartortle': 8, 'Blastoise': 9,
    'Caterpie': 10, 'Metapod': 11, 'Butterfree': 12,
    'Weedle': 13, 'Kakuna': 14, 'Beedrill': 15,
    'Pidgey': 16, 'Pidgeotto': 17, 'Pidgeot': 18,
    'Rattata': 19, 'Raticate': 20,
    'Spearow': 21, 'Fearow': 22,
    'Ekans': 23, 'Arbok': 24,
    'Pikachu': 25, 'Raichu': 26,
    'Sandshrew': 27, 'Sandslash': 28,
    'Nidoran♀': 29, 'Nidorina': 30, 'Nidoqueen': 31,
    'Nidoran♂': 32, 'Nidorino': 33, 'Nidoking': 34,
    'Clefairy': 35, 'Clefable': 36,
    'Vulpix': 37, 'Ninetales': 38,
    'Jigglypuff': 39, 'Wigglytuff': 40,
    'Zubat': 41, 'Golbat': 42,
    'Oddish': 43, 'Gloom': 44, 'Vileplume': 45,
    'Paras': 46, 'Parasect': 47,
    'Venonat': 48, 'Venomoth': 49,
    'Diglett': 50, 'Dugtrio': 51,
    'Meowth': 52, 'Persian': 53,
    'Psyduck': 54, 'Golduck': 55,
    'Mankey': 56, 'Primeape': 57,
    'Growlithe': 58, 'Arcanine': 59,
    'Poliwag': 60, 'Poliwhirl': 61, 'Poliwrath': 62,
    'Abra': 63, 'Kadabra': 64, 'Alakazam': 65,
    'Machop': 66, 'Machoke': 67, 'Machamp': 68,
    'Bellsprout': 69, 'Weepinbell': 70, 'Victreebel': 71,
    'Tentacool': 72, 'Tentacruel': 73,
    'Geodude': 74, 'Graveler': 75, 'Golem': 76,
    'Ponyta': 77, 'Rapidash': 78,
    'Slowpoke': 79, 'Slowbro': 80,
    'Magnemite': 81, 'Magneton': 82,
    'Farfetch\'d': 83, 'Doduo': 84, 'Dodrio': 85,
    'Seel': 86, 'Dewgong': 87,
    'Grimer': 88, 'Muk': 89,
    'Shellder': 90, 'Cloyster': 91,
    'Gastly': 92, 'Haunter': 93, 'Gengar': 94,
    'Onix': 95, 'Drowzee': 96, 'Hypno': 97,
    'Krabby': 98, 'Kingler': 99,
    'Voltorb': 100, 'Electrode': 101,
    'Eevee': 133, 'Snorlax': 143, 'Mewtwo': 150, 'Rayquaza': 384
  };
  return { id: dex[p.nombre] || p.id, url: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${dex[p.nombre] || p.id}.png` };
};

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [hallOfFame, setHallOfFame] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDark, setIsDark] = useState(false);
  const [captureMessage, setCaptureMessage] = useState('');
  const [trainers, setTrainers] = useState([]);
  const [exchangeState, setExchangeState] = useState({ trainer1: '', pokemon1: '', trainer2: '', pokemon2: '' });
  const [exchangeMessage, setExchangeMessage] = useState('');

  // Battle Simulator State
  const [attacker, setAttacker] = useState(null);
  const [defender, setDefender] = useState(null);
  const [battleResult, setBattleResult] = useState('');

  useEffect(() => {
    const fetchPokemonData = async () => {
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
    const fetchHallOfFame = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/pokemon/hall-of-fame');
        setHallOfFame(response.data);
      } catch (err) {
        console.error('Error fetching hall of fame:', err);
      }
    };
    const fetchTrainersData = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/entrenadores');
        setTrainers(response.data);
      } catch (err) {
        console.error('Error fetching trainers:', err);
      }
    };
    fetchPokemonData();
    fetchHallOfFame();
    fetchTrainersData();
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

  const fetchHallOfFame = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/pokemon/hall-of-fame');
      setHallOfFame(response.data);
    } catch (err) {
      console.error('Error fetching hall of fame:', err);
    }
  };

  const capturePokemon = async () => {
    const pokeDict = {
      'Pikachu': 'Eléctrico',
      'Charmander': 'Fuego',
      'Squirtle': 'Agua',
      'Bulbasaur': 'Planta',
      'Eevee': 'Normal',
      'Snorlax': 'Normal',
      'Mewtwo': 'Psíquico',
      'Rayquaza': 'Dragón'
    };
    const names = Object.keys(pokeDict);
    const chosenName = names[Math.floor(Math.random() * names.length)];
    
    const randomPokemon = {
      nombre: chosenName,
      tipo_principal: pokeDict[chosenName],
      nivel: Math.floor(Math.random() * 10) + 1,
      ataque: Math.floor(Math.random() * 50) + 10,
      defensa: Math.floor(Math.random() * 50) + 10,
      velocidad: Math.floor(Math.random() * 50) + 10
    };

    try {
      setCaptureMessage('¡Lanzando Pokéball...!');
      const response = await axios.post('http://localhost:3000/api/pokemon/capture', randomPokemon);
      setTimeout(() => {
        setCaptureMessage(`¡Atrapaste a ${response.data.nombre}!`);
        fetchPokemon();
        setTimeout(() => setCaptureMessage(''), 3000);
      }, 1500); // Simulate catch delay
    } catch (error) {
      console.error('Error capturing Pokemon:', error);
      setCaptureMessage('El Pokémon escapó...');
      setTimeout(() => setCaptureMessage(''), 3000);
    }
  };

  const handleExchange = async () => {
    const { trainer1, pokemon1, trainer2, pokemon2 } = exchangeState;
    if (trainer1 === trainer2) {
      setExchangeMessage('No puedes intercambiar Pokémon con el mismo entrenador.');
      return;
    }
    
    try {
      const response = await axios.post('http://localhost:3000/api/exchange', {
        trainer1Id: trainer1,
        pokemon1Id: pokemon1,
        trainer2Id: trainer2,
        pokemon2Id: pokemon2
      });
      setExchangeMessage(response.data.message);
      fetchPokemon();
      setTimeout(() => setExchangeMessage(''), 4000);
      setExchangeState({ trainer1: '', pokemon1: '', trainer2: '', pokemon2: '' });
    } catch (err) {
      setExchangeMessage(err.response?.data?.error || 'Error en el intercambio');
      setTimeout(() => setExchangeMessage(''), 4000);
    }
  };

  const trainPokemon = async (id, e) => {
    e.stopPropagation();
    try {
      const response = await axios.put(`http://localhost:3000/api/pokemon/${id}/train`);
      alert(response.data.message);
      fetchPokemon();
      if (attacker?.id === id) setAttacker(response.data.pokemon);
      if (defender?.id === id) setDefender(response.data.pokemon);
    } catch (error) {
      console.error('Error training Pokemon:', error);
      alert('Error en el entrenamiento');
    }
  };

  const releasePokemon = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('¿Estás seguro de que quieres liberar a este Pokémon? ¡Será para siempre!')) {
      try {
        await axios.delete(`http://localhost:3000/api/pokemon/${id}/release`);
        fetchPokemon();
        if (attacker?.id === id) clearBattle();
        if (defender?.id === id) clearBattle();
      } catch (error) {
        console.error('Error releasing Pokemon:', error);
        alert('Error al liberar');
      }
    }
  };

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
        <div className="sidebar-item" onClick={() => document.querySelector('.search-filter-container').scrollIntoView({ behavior: 'smooth' })}>
          <Search size={24} />
          <span className="sidebar-tooltip">POKÉDEX</span>
        </div>
        <div className="sidebar-item" onClick={() => document.getElementById('captured-section').scrollIntoView({ behavior: 'smooth' })}>
          <Shield size={24} />
          <span className="sidebar-tooltip">CAPTURADOS</span>
        </div>
        <div className="sidebar-item" onClick={() => document.getElementById('hall-of-fame-section').scrollIntoView({ behavior: 'smooth' })}>
          <Trophy size={24} color="gold" />
          <span className="sidebar-tooltip">SALÓN FAMA</span>
        </div>
        <div className="sidebar-item" onClick={() => document.getElementById('exchange-section').scrollIntoView({ behavior: 'smooth' })}>
          <RefreshCw size={24} />
          <span className="sidebar-tooltip">INTERCAMBIO</span>
        </div>
        <div className="sidebar-item" onClick={() => document.querySelector('.battle-section').scrollIntoView({ behavior: 'smooth' })}>
          <Swords size={24} />
          <span className="sidebar-tooltip">ARENA</span>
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
        
        <div className="capture-container" style={{ marginTop: '20px' }}>
          <button className="simulate-btn capture-btn" onClick={capturePokemon}>
            🔴 Capturar Pokémon Salvaje
          </button>
          {captureMessage && <p className="capture-message">{captureMessage}</p>}
        </div>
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
                  <img src={getPokeImage(attacker).url} alt={attacker.nombre} />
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
                  <img src={getPokeImage(defender).url} alt={defender.nombre} />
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

      {/* Exchange Section */}
      <section className="exchange-section" id="exchange-section" style={{ marginTop: '5rem', marginBottom: '5rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 800 }}>
            <RefreshCw size={36} color="var(--primary)" style={{ marginRight: '15px' }} />
            CENTRO DE INTERCAMBIO
        </h2>
        <div className="exchange-container" style={{ background: 'var(--surface)', padding: '2rem', borderRadius: '2rem', border: '2px dashed var(--border)', display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', alignItems: 'center' }}>
            
            {/* Trainer 1 */}
            <div className="exchange-box" style={{ flex: '1', minWidth: '250px' }}>
                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Users size={24} color="var(--primary)" /> Entrenador 1
                </h3>
                <select 
                    value={exchangeState.trainer1} 
                    onChange={(e) => setExchangeState({...exchangeState, trainer1: e.target.value, pokemon1: ''})}
                    className="sort-select" style={{ width: '100%', marginBottom: '1rem' }}
                >
                    <option value="">Selecciona un Entrenador</option>
                    {trainers.map(t => <option key={t.id} value={t.id}>{t.nombre}</option>)}
                </select>

                {exchangeState.trainer1 && (
                    <select 
                        value={exchangeState.pokemon1} 
                        onChange={(e) => setExchangeState({...exchangeState, pokemon1: e.target.value})}
                        className="sort-select" style={{ width: '100%' }}
                    >
                        <option value="">Selecciona su Pokémon</option>
                        {pokemon.filter(p => String(p.entrenador_id) === String(exchangeState.trainer1)).map(p => (
                            <option key={p.id} value={p.id}>{p.nombre} (Nivel {p.nivel})</option>
                        ))}
                    </select>
                )}
            </div>

            <div style={{ flex: '0 0 auto', textAlign: 'center' }}>
                <ArrowLeftRight size={48} color="var(--primary)" />
            </div>

            {/* Trainer 2 */}
            <div className="exchange-box" style={{ flex: '1', minWidth: '250px' }}>
                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Users size={24} color="var(--primary)" /> Entrenador 2
                </h3>
                <select 
                    value={exchangeState.trainer2} 
                    onChange={(e) => setExchangeState({...exchangeState, trainer2: e.target.value, pokemon2: ''})}
                    className="sort-select" style={{ width: '100%', marginBottom: '1rem' }}
                >
                    <option value="">Selecciona un Entrenador</option>
                    {trainers.map(t => <option key={t.id} value={t.id}>{t.nombre}</option>)}
                </select>

                {exchangeState.trainer2 && (
                    <select 
                        value={exchangeState.pokemon2} 
                        onChange={(e) => setExchangeState({...exchangeState, pokemon2: e.target.value})}
                        className="sort-select" style={{ width: '100%' }}
                    >
                        <option value="">Selecciona su Pokémon</option>
                        {pokemon.filter(p => String(p.entrenador_id) === String(exchangeState.trainer2)).map(p => (
                            <option key={p.id} value={p.id}>{p.nombre} (Nivel {p.nivel})</option>
                        ))}
                    </select>
                )}
            </div>

            <div style={{ width: '100%', textAlign: 'center', marginTop: '1.5rem' }}>
                <button className="simulate-btn" onClick={handleExchange} disabled={!exchangeState.trainer1 || !exchangeState.pokemon1 || !exchangeState.trainer2 || !exchangeState.pokemon2} style={{ padding: '1rem 3rem' }}>
                    <RefreshCw size={24} style={{ marginRight: '10px' }} />
                    Realizar Intercambio
                </button>
                {exchangeMessage && (
                    <p style={{ marginTop: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', fontSize: '1.3rem' }}>
                        {exchangeMessage}
                    </p>
                )}
            </div>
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

      {/* Originales Grid */}
      <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', marginTop: '2rem', fontWeight: 800 }}>Pokémon Originales</h2>
      <div className="pokemon-grid">
        {filteredPokemon.filter(p => p.id <= 101).map((p) => (
          <div
            key={p.id}
            className={`pokemon-card ${attacker?.id === p.id || defender?.id === p.id ? 'selected-for-battle' : ''}`}
            onClick={() => selectForBattle(p)}
          >
            <span className="pokemon-id">#{String(p.id).padStart(3, '0')}</span>
            <div className="pokemon-image-container">
              <img className="pokemon-image" src={getPokeImage(p).url} alt={p.nombre} />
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

              <div className="stat">
                <span className="stat-label">⭐ NIVEL</span>
                <span className="stat-value">{p.nivel}</span>
              </div>
            </div>

            <div className="pokemon-actions" style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button className="action-btn train-btn" onClick={(e) => trainPokemon(p.id, e)} style={{ flex: 1, padding: '8px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                Entrenar
              </button>
              <button className="action-btn release-btn" onClick={(e) => releasePokemon(p.id, e)} style={{ flex: 1, padding: '8px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                Liberar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Capturados Grid */}
      <div id="captured-section" style={{ marginTop: '5rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontWeight: 800 }}>
          <Shield size={36} color="var(--primary)" style={{ marginRight: '15px', verticalAlign: 'middle' }} />
          Tus Capturas
        </h2>
        {filteredPokemon.filter(p => p.id > 101).length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface)', borderRadius: '2rem', border: '2px dashed var(--border)' }}>
            <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>Aún no has capturado ningún Pokémon salvaje.</p>
            <p style={{ marginTop: '1rem' }}>¡Usa el botón de arriba para lanzar una Pokéball!</p>
          </div>
        ) : (
          <div className="pokemon-grid">
            {filteredPokemon.filter(p => p.id > 101).sort((a,b) => a.nombre.localeCompare(b.nombre)).map((p) => (
              <div
                key={p.id}
                className={`pokemon-card ${attacker?.id === p.id || defender?.id === p.id ? 'selected-for-battle' : ''}`}
                onClick={() => selectForBattle(p)}
                style={{ borderColor: 'var(--primary)' }}
              >
                <span className="pokemon-id">#{String(getPokeImage(p).id).padStart(3, '0')}</span>
                <span style={{marginLeft: '10px', fontSize: '10px', background: 'var(--primary)', color: '#fff', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold'}}>CAPTURADO</span>
                <div className="pokemon-image-container">
                  <img className="pokemon-image" src={getPokeImage(p).url} alt={p.nombre} />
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

                  <div className="stat">
                    <span className="stat-label">⭐ NIVEL</span>
                    <span className="stat-value">{p.nivel}</span>
                  </div>
                </div>

                <div className="pokemon-actions" style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                  <button className="action-btn train-btn" onClick={(e) => trainPokemon(p.id, e)} style={{ flex: 1, padding: '8px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Entrenar
                  </button>
                  <button className="action-btn release-btn" onClick={(e) => releasePokemon(p.id, e)} style={{ flex: 1, padding: '8px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Liberar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hall of Fame Grid */}
      <div id="hall-of-fame-section" style={{ marginTop: '5rem', marginBottom: '5rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontWeight: 800, color: 'gold', textShadow: '0 0 10px rgba(255,215,0,0.5)' }}>
          <Trophy size={36} color="gold" style={{ marginRight: '15px', verticalAlign: 'middle', filter: 'drop-shadow(0 0 5px rgba(255,215,0,0.8))' }} />
          Salón de la Fama
        </h2>
        {hallOfFame.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface)', borderRadius: '2rem', border: '2px dashed var(--border)' }}>
            <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>Cargando Salón de la Fama...</p>
          </div>
        ) : (
          <div className="pokemon-grid">
            {hallOfFame.map((p, index) => (
              <div
                key={p.id + '-' + index}
                className="pokemon-card"
                style={{ 
                  borderColor: index === 0 ? 'gold' : index === 1 ? 'silver' : index === 2 ? '#cd7f32' : 'var(--border)',
                  background: index === 0 ? 'rgba(255,215,0,0.05)' : 'var(--surface)' 
                }}
              >
                <div style={{ position: 'absolute', top: '-15px', left: '-15px', width: '40px', height: '40px', background: index === 0 ? 'gold' : index === 1 ? 'silver' : index === 2 ? '#cd7f32' : 'var(--primary)', color: index === 0 ? '#000' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontWeight: 'bold', fontSize: '1.2rem', zIndex: 10, boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
                  #{index + 1}
                </div>
                <span className="pokemon-id" style={{opacity: 0.5}}>#{String(getPokeImage(p).id).padStart(3, '0')}</span>
                <div className="pokemon-image-container">
                  <img className="pokemon-image" src={getPokeImage(p).url} alt={p.nombre} />
                </div>

                <h2 className="pokemon-name" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{p.nombre}</h2>
                
                <div style={{ textAlign: 'center', marginBottom: '1rem', color: 'gold', fontWeight: 'bold', fontSize: '1.2rem', textShadow: '0 0 5px rgba(255,215,0,0.3)' }}>
                  Poder Total: {p.total_stats}
                </div>

                <div className="pokemon-types">
                  <span className="type-badge" style={{ background: typeGradients[p.tipo_principal.toLowerCase()] || '#666' }}>
                    {p.tipo_principal}
                  </span>
                </div>

                <div className="pokemon-stats" style={{opacity: 0.8}}>
                  <div className="stat">
                    <span className="stat-label"><Zap size={14} /> ATA: {p.ataque}</span>
                    <span className="stat-label" style={{marginLeft: 'auto'}}><Shield size={14} /> DEF: {p.defensa}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label"><Activity size={14} /> VEL: {p.velocidad}</span>
                    <span className="stat-label" style={{marginLeft: 'auto'}}>⭐ NIVEL: {p.nivel}</span>
                  </div>
                </div>
                
                <div className="pokemon-actions" style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                  <button className="action-btn train-btn" onClick={(e) => trainPokemon(p.id, e)} style={{ flex: 1, padding: '8px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Entrenar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default App;
