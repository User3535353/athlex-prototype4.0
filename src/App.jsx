import React, { useState, useEffect } from 'react';

// ==================== CONFIGURATION ====================

const ranks = [
  { name: 'Starter', emoji: '🌟', threshold: 0 },
  { name: 'Beginner', emoji: '🔥', threshold: 250 },
  { name: 'Novice', emoji: '⚡', threshold: 750 },
  { name: 'Fit', emoji: '💪', threshold: 1500 },
  { name: 'Challenger', emoji: '🏆', threshold: 3000 },
  { name: 'Epic', emoji: '👑', threshold: 5000 },
  { name: 'Beast', emoji: '🦾', threshold: 7500 },
  { name: 'All-Star', emoji: '🌟', threshold: 10000 },
];

const sports = [
  { id: 'football', name: 'Football', emoji: '⚽' },
  { id: 'basketball', name: 'Basketball', emoji: '🏀' },
  { id: 'hockey', name: 'Hockey', emoji: '🏒' },
  { id: 'running', name: 'Running', emoji: '🏃' },
  { id: 'rugby', name: 'Rugby', emoji: '🏉' },
  { id: 'tennis', name: 'Tennis', emoji: '🎾' },
  { id: 'cycling', name: 'Cycling', emoji: '🚴' },
  { id: 'strength', name: 'Strength', emoji: '💪' },
];

const drills = {
  football: [
    { id: 'penalty', name: 'Penalty Kicks', difficulty: 'easy', tokens: 50 },
    { id: 'dribble', name: 'Dribble Course', difficulty: 'medium', tokens: 100 },
    { id: 'shooting', name: 'Shooting Practice', difficulty: 'medium', tokens: 100 },
    { id: 'tackling', name: 'Tackling Drills', difficulty: 'hard', tokens: 150 },
    { id: 'passing', name: 'Long Pass Accuracy', difficulty: 'medium', tokens: 100 },
    { id: 'endurance', name: 'Full Match Simulation', difficulty: 'hard', tokens: 150 },
  ],
  basketball: [
    { id: 'freethrows', name: 'Free Throws', difficulty: 'easy', tokens: 50 },
    { id: 'dribbling', name: 'Dribbling Drills', difficulty: 'medium', tokens: 100 },
    { id: 'shooting', name: 'Three Pointers', difficulty: 'medium', tokens: 100 },
    { id: 'defense', name: 'Defensive Slides', difficulty: 'hard', tokens: 150 },
    { id: 'layups', name: 'Layup Practice', difficulty: 'medium', tokens: 100 },
    { id: 'conditioning', name: 'Full Court Sprints', difficulty: 'hard', tokens: 150 },
  ],
  hockey: [
    { id: 'skating', name: 'Skating Drills', difficulty: 'easy', tokens: 50 },
    { id: 'stickhandling', name: 'Stick Handling', difficulty: 'medium', tokens: 100 },
    { id: 'shooting', name: 'Shooting Accuracy', difficulty: 'medium', tokens: 100 },
    { id: 'checking', name: 'Body Checking', difficulty: 'hard', tokens: 150 },
    { id: 'passing', name: 'Passing Drills', difficulty: 'medium', tokens: 100 },
    { id: 'endurance', name: 'Power Skating', difficulty: 'hard', tokens: 150 },
  ],
  running: [
    { id: 'sprints', name: '100m Sprints', difficulty: 'easy', tokens: 50 },
    { id: 'intervals', name: 'Interval Training', difficulty: 'medium', tokens: 100 },
    { id: 'hills', name: 'Hill Running', difficulty: 'medium', tokens: 100 },
    { id: 'longrun', name: '10K Run', difficulty: 'hard', tokens: 150 },
    { id: 'tempo', name: 'Tempo Run', difficulty: 'medium', tokens: 100 },
    { id: 'marathon', name: 'Half Marathon', difficulty: 'hard', tokens: 150 },
  ],
  rugby: [
    { id: 'tackling', name: 'Tackling Drills', difficulty: 'easy', tokens: 50 },
    { id: 'scrum', name: 'Scrum Practice', difficulty: 'medium', tokens: 100 },
    { id: 'lineout', name: 'Lineout Throws', difficulty: 'medium', tokens: 100 },
    { id: 'ruck', name: 'Ruck Training', difficulty: 'hard', tokens: 150 },
    { id: 'kicking', name: 'Goal Kicking', difficulty: 'medium', tokens: 100 },
    { id: 'conditioning', name: 'Match Fitness', difficulty: 'hard', tokens: 150 },
  ],
  tennis: [
    { id: 'serves', name: 'Serve Practice', difficulty: 'easy', tokens: 50 },
    { id: 'forehand', name: 'Forehand Drills', difficulty: 'medium', tokens: 100 },
    { id: 'backhand', name: 'Backhand Drills', difficulty: 'medium', tokens: 100 },
    { id: 'volley', name: 'Net Play', difficulty: 'hard', tokens: 150 },
    { id: 'footwork', name: 'Footwork Training', difficulty: 'medium', tokens: 100 },
    { id: 'match', name: 'Match Simulation', difficulty: 'hard', tokens: 150 },
  ],
  cycling: [
    { id: 'sprints', name: 'Sprint Intervals', difficulty: 'easy', tokens: 50 },
    { id: 'climbs', name: 'Hill Climbs', difficulty: 'medium', tokens: 100 },
    { id: 'endurance', name: 'Long Distance', difficulty: 'medium', tokens: 100 },
    { id: 'intervals', name: 'HIIT Training', difficulty: 'hard', tokens: 150 },
    { id: 'cadence', name: 'Cadence Drills', difficulty: 'medium', tokens: 100 },
    { id: 'mountain', name: 'Mountain Course', difficulty: 'hard', tokens: 150 },
  ],
  strength: [
    { id: 'pushups', name: 'Push-ups', difficulty: 'easy', tokens: 50 },
    { id: 'squats', name: 'Squats', difficulty: 'medium', tokens: 100 },
    { id: 'deadlifts', name: 'Deadlifts', difficulty: 'medium', tokens: 100 },
    { id: 'benchpress', name: 'Bench Press', difficulty: 'hard', tokens: 150 },
    { id: 'pullups', name: 'Pull-ups', difficulty: 'medium', tokens: 100 },
    { id: 'olympic', name: 'Olympic Lifts', difficulty: 'hard', tokens: 150 },
  ],
};

const challenges = [
  { 
    id: 'multi-sport', 
    name: '🏅 Multi-Sport Master', 
    description: 'Do drills from 3 different sports today', 
    tokens: 200, 
    completed: false,
    rarity: 'rare'
  },
  { 
    id: 'hard-drills', 
    name: '💪 Beast Mode', 
    description: 'Complete 5 hard drills this week', 
    tokens: 300, 
    completed: false,
    rarity: 'epic'
  },
  { 
    id: 'daily-tokens', 
    name: '💰 Coin Collector', 
    description: 'Earn 500 coins in one day', 
    tokens: 250, 
    completed: false,
    rarity: 'rare'
  },
  { 
    id: 'boss-beater', 
    name: '⚔️ Boss Slayer', 
    description: 'Defeat any boss in the arena', 
    tokens: 500, 
    completed: false,
    rarity: 'legendary'
  },
  { 
    id: 'streak-warrior', 
    name: '🔥 Flame Keeper', 
    description: 'Maintain a 7-day streak', 
    tokens: 400, 
    completed: false,
    rarity: 'epic'
  },
  { 
    id: 'drill-master', 
    name: '🎯 Drill Master', 
    description: 'Complete 20 total drills', 
    tokens: 350, 
    completed: false,
    rarity: 'rare'
  },
  { 
    id: 'token-collector', 
    name: '💎 Treasure Hunter', 
    description: 'Earn 1000 total coins', 
    tokens: 450, 
    completed: false,
    rarity: 'epic'
  },
];

// ==================== UTILITY FUNCTIONS ====================

function calculateRank(tokens) {
  for (let i = ranks.length - 1; i >= 0; i--) {
    if (tokens >= ranks[i].threshold) {
      return ranks[i];
    }
  }
  return ranks[0];
}

function getDamage(difficulty) {
  switch (difficulty) {
    case 'easy': return 15;
    case 'medium': return 25;
    case 'hard': return 40;
    default: return 15;
  }
}

function loadFromStorage(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

// ==================== MAIN APP COMPONENT ====================

export default function App() {
  // ==================== STATE MANAGEMENT ====================
  
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSport, setCurrentSport] = useState(null);
  const [tokens, setTokens] = useState(() => loadFromStorage('athlex_tokens', 0));
  const [streak, setStreak] = useState(() => loadFromStorage('athlex_streak', 1));
  const [achievements, setAchievements] = useState(() => loadFromStorage('athlex_achievements', []));
  const [completedDrills, setCompletedDrills] = useState(() => loadFromStorage('athlex_completed_drills', []));
  const [dailyTokens, setDailyTokens] = useState(() => loadFromStorage('athlex_daily_tokens', 0));
  const [lastPlayDate, setLastPlayDate] = useState(() => loadFromStorage('athlex_last_play_date', new Date().toDateString()));
  const [challengeProgress, setChallengeProgress] = useState(() => loadFromStorage('athlex_challenges', challenges));
  const [showDrillSelection, setShowDrillSelection] = useState(false);
  const [selectedBoss, setSelectedBoss] = useState(null);
  const [username, setUsername] = useState(() => loadFromStorage('athlex_username', ''));
  const [showUsernameModal, setShowUsernameModal] = useState(() => !loadFromStorage('athlex_username', ''));
  
  const [bossStates, setBossStates] = useState(() => loadFromStorage('athlex_boss_states', {
    ironTitan: { hp: 100, maxHp: 100, unlocked: false, defeated: false },
    shadowSprinter: { hp: 200, maxHp: 200, unlocked: false, defeated: false },
    athlexChampion: { hp: 300, maxHp: 300, unlocked: false, defeated: false },
  }));

  const rank = calculateRank(tokens);

  // ==================== EFFECTS ====================
  
  // Update boss unlock status based on rank
  useEffect(() => {
    setBossStates(prev => ({
      ...prev,
      ironTitan: { ...prev.ironTitan, unlocked: rank.threshold >= 750 },
      shadowSprinter: { ...prev.shadowSprinter, unlocked: rank.threshold >= 3000 },
      athlexChampion: { ...prev.athlexChampion, unlocked: rank.threshold >= 5000 },
    }));
  }, [rank]);

  // Save state to localStorage whenever it changes
  useEffect(() => saveToStorage('athlex_tokens', tokens), [tokens]);
  useEffect(() => saveToStorage('athlex_streak', streak), [streak]);
  useEffect(() => saveToStorage('athlex_achievements', achievements), [achievements]);
  useEffect(() => saveToStorage('athlex_completed_drills', completedDrills), [completedDrills]);
  useEffect(() => saveToStorage('athlex_daily_tokens', dailyTokens), [dailyTokens]);
  useEffect(() => saveToStorage('athlex_last_play_date', lastPlayDate), [lastPlayDate]);
  useEffect(() => saveToStorage('athlex_challenges', challengeProgress), [challengeProgress]);
  useEffect(() => saveToStorage('athlex_boss_states', bossStates), [bossStates]);
  useEffect(() => saveToStorage('athlex_username', username), [username]);

  // Check daily streak
  useEffect(() => {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    if (lastPlayDate !== today) {
      if (lastPlayDate === yesterday) {
        setStreak(prev => prev + 1);
      } else {
        setStreak(1);
      }
      setLastPlayDate(today);
      setDailyTokens(0);
    }
  }, [lastPlayDate]);

  // Check challenge completion
  useEffect(() => {
    const updatedChallenges = challengeProgress.map(challenge => {
      if (challenge.completed) return challenge;
      
      let completed = false;
      switch (challenge.id) {
        case 'multi-sport':
          const todayDrills = completedDrills.filter(d => d.date === new Date().toDateString());
          const uniqueSports = new Set(todayDrills.map(d => d.sport));
          completed = uniqueSports.size >= 3;
          break;
        case 'hard-drills':
          const weekAgo = new Date(Date.now() - 7 * 86400000);
          const hardDrills = completedDrills.filter(d => 
            d.difficulty === 'hard' && new Date(d.date) > weekAgo
          );
          completed = hardDrills.length >= 5;
          break;
        case 'daily-tokens':
          completed = dailyTokens >= 500;
          break;
        case 'boss-beater':
          completed = achievements.some(a => a.includes('Defeated'));
          break;
        case 'streak-warrior':
          completed = streak >= 7;
          break;
        case 'drill-master':
          completed = completedDrills.length >= 20;
          break;
        case 'token-collector':
          completed = tokens >= 1000;
          break;
      }
      return { ...challenge, completed };
    });
    
    setChallengeProgress(updatedChallenges);
  }, [completedDrills, dailyTokens, achievements, streak, tokens]);

  // ==================== HANDLER FUNCTIONS ====================
  
  const saveUsername = () => {
    if (username.trim()) {
      saveToStorage('athlex_username', username);
      setShowUsernameModal(false);
    }
  };

  const completeDrill = (drill, sportId) => {
    const newTokens = tokens + drill.tokens;
    setTokens(newTokens);
    setDailyTokens(prev => prev + drill.tokens);
    
    const drillRecord = {
      id: drill.id,
      sport: sportId,
      date: new Date().toDateString(),
      difficulty: drill.difficulty
    };
    setCompletedDrills(prev => [...prev, drillRecord]);
    
    // Check for sport completion achievement
    const sportDrills = drills[sportId];
    const completedSportDrills = completedDrills.filter(d => d.sport === sportId).map(d => d.id);
    if (sportDrills.every(d => completedSportDrills.includes(d.id))) {
      const achievement = `Completed All ${sportId.charAt(0).toUpperCase() + sportId.slice(1)} Drills`;
      if (!achievements.includes(achievement)) {
        setAchievements(prev => [...prev, achievement]);
      }
    }
  };

  const attackBoss = (drill, sportId) => {
    if (!selectedBoss) return;
    
    const damage = getDamage(drill.difficulty);
    const newHp = Math.max(0, bossStates[selectedBoss].hp - damage);
    
    setBossStates(prev => ({
      ...prev,
      [selectedBoss]: { ...prev[selectedBoss], hp: newHp }
    }));
    
    completeDrill(drill, sportId);
    
    if (newHp === 0 && !bossStates[selectedBoss].defeated) {
      const bossName = selectedBoss === 'ironTitan' ? 'The Iron Titan' : 
                      selectedBoss === 'shadowSprinter' ? 'The Shadow Sprinter' : 
                      'The Athlex Champion';
      
      const newAchievements = [
        `Defeated ${bossName}`,
        `Boss Slayer - ${bossName}`
      ];
      
      setAchievements(prev => [...prev, ...newAchievements.filter(a => !prev.includes(a))]);
      setTokens(prev => prev + 500);
      
      setBossStates(prev => ({
        ...prev,
        [selectedBoss]: { 
          ...prev[selectedBoss], 
          hp: prev[selectedBoss].maxHp, 
          defeated: true 
        }
      }));
      
      setShowDrillSelection(false);
      setSelectedBoss(null);
    }
  };

  const claimChallenge = (challengeId) => {
    const challenge = challengeProgress.find(c => c.id === challengeId);
    if (challenge && challenge.completed && !challenge.claimed) {
      setTokens(prev => prev + challenge.tokens);
      setChallengeProgress(prev => 
        prev.map(c => c.id === challengeId ? { ...c, claimed: true } : c)
      );
    }
  };

  // ==================== COMPONENTS ====================
  
  const Header = () => (
    <header className="app-header">
      <div className="header-content">
        <div className="header-flex">
          <div className="header-brand">
            <h1 className="logo">ATHLEX</h1>
            <span className="slogan">Your coach for your beloved sports</span>
          </div>
          <nav className="nav-buttons">
            <button
              onClick={() => { setCurrentPage('home'); setCurrentSport(null); }}
              className={`nav-button ${currentPage === 'home' ? 'active' : ''}`}
            >
              🏠 Home
            </button>
            <button
              onClick={() => { setCurrentPage('profile'); setCurrentSport(null); }}
              className={`nav-button ${currentPage === 'profile' ? 'active' : ''}`}
            >
              👤 Profile
            </button>
            <button
              onClick={() => { setCurrentPage('challenges'); setCurrentSport(null); }}
              className={`nav-button ${currentPage === 'challenges' ? 'active' : ''}`}
            >
              🎯 Challenges
            </button>
            <button
              onClick={() => { setCurrentPage('bosses'); setCurrentSport(null); }}
              className={`nav-button ${currentPage === 'bosses' ? 'active' : ''}`}
            >
              👑 Boss Arena
            </button>
          </nav>
        </div>
      </div>
    </header>
  );

  const UsernameModal = () => (
    <div className="modal-overlay">
      <div className="username-modal">
        <h2 className="modal-title">Welcome to Athlex! 🎮</h2>
        <p className="modal-description">Choose your athlete name to begin your journey!</p>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username..."
          className="username-input"
          maxLength={20}
        />
        <button
          onClick={saveUsername}
          className="start-button"
          disabled={!username.trim()}
        >
          Start Training 🚀
        </button>
      </div>
    </div>
  );

  const HomePage = () => (
    <main className="main-container">
      <div className="home-header">
        <div className="stats-container">
          <div className="stat-card">
            <span className="rank-display">{rank.emoji} {rank.name}</span>
          </div>
          <div className="stat-card">
            <span className="streak-display">🔥 {streak} Day Streak</span>
          </div>
        </div>
        <div className="tokens-display">
          <span className="tokens-text">🪙 {tokens} Tokens </span>
        </div>
      </div>
      
      <h2 className="page-title">Choose Your Sport</h2>
      <div className="sports-grid">
        {sports.map(sport => (
          <button
            key={sport.id}
            onClick={() => { setCurrentSport(sport.id); setCurrentPage('sport'); }}
            className="sport-card"
          >
            <div className="sport-emoji">{sport.emoji}</div>
            <div className="sport-name">{sport.name}</div>
          </button>
        ))}
      </div>
    </main>
  );

  const SportPage = () => {
    const sport = sports.find(s => s.id === currentSport);
    const sportDrills = drills[currentSport] || [];
    
    return (
      <main className="main-container">
        <div className="sport-header">
          <button
            onClick={() => { setCurrentPage('home'); setCurrentSport(null); }}
            className="back-button"
          >
            ← Back
          </button>
          <h2 className="sport-title">
            <span className="sport-title-emoji">{sport.emoji}</span>
            {sport.name} Drills
          </h2>
        </div>
        
        <div className="drills-grid">
          {sportDrills.map(drill => (
            <div key={drill.id} className="drill-card">
              <div className="drill-header">
                <div className="drill-title">
                  <span>{drill.name}</span>
                  <span className={`difficulty-badge difficulty-${drill.difficulty}`}>
                    {drill.difficulty}
                  </span>
                </div>
                <p className="drill-description">Complete to earn {drill.tokens} coins</p>
              </div>
              <div className="drill-content">
                <button
                  onClick={() => completeDrill(drill, currentSport)}
                  className="complete-button"
                >
                  Complete ({drill.tokens} 🪙)
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    );
  };

  const ProfilePage = () => (
    <main className="main-container">
      <h2 className="page-title">Your Profile</h2>
      
      <div className="profile-grid">
        <div className="profile-card">
          <div className="profile-header">
            <h3 className="profile-title">
              <span className="profile-title-icon">👤</span>
              {username || 'Athlete'}
            </h3>
          </div>
          <div className="profile-content">
            <div className="stat-row">
              <span className="stat-label">Current Rank:</span>
              <span className="stat-value rank-value">{rank.emoji} {rank.name}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Total Coins:</span>
              <span className="stat-value tokens-value">🪙 {tokens}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Day Streak:</span>
              <span className="stat-value streak-value">🔥 {streak}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Drills Completed:</span>
              <span className="stat-value drills-value">🎯 {completedDrills.length}</span>
            </div>
          </div>
        </div>
        
        <div className="profile-card">
          <div className="profile-header">
            <h3 className="profile-title">
              <span className="profile-title-icon">🏆</span>
              Achievements
            </h3>
          </div>
          <div className="profile-content">
            {achievements.length > 0 ? (
              <div className="achievements-list">
                {achievements.map((achievement, index) => (
                  <div key={index} className="achievement-item">
                    <span className="achievement-text">⭐ {achievement}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-achievements">No achievements yet. Keep training!</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );

  const ChallengesPage = () => (
    <main className="main-container">
      <h2 className="page-title">🎯 Epic Challenges</h2>
      
      <div className="challenges-container">
        <div className="challenges-grid">
          {challengeProgress.map(challenge => (
            <div key={challenge.id} className={`challenge-card challenge-${challenge.rarity} ${challenge.completed && !challenge.claimed ? 'available' : ''}`}>
              <div className="challenge-header">
                <div className="challenge-title">
                  <span className="challenge-name">{challenge.name}</span>
                  <span className="challenge-reward">+{challenge.tokens} 🪙</span>
                </div>
                <p className="challenge-description">{challenge.description}</p>
              </div>
              <div className="challenge-content">
                <button
                  onClick={() => claimChallenge(challenge.id)}
                  disabled={!challenge.completed || challenge.claimed}
                  className={`claim-button claim-${challenge.rarity} ${
                    challenge.claimed ? 'claimed' : 
                    challenge.completed ? 'available' : 
                    'locked'
                  }`}
                >
                  {challenge.claimed ? '✅ Claimed' : 
                   challenge.completed ? '🎉 Claim Reward' : 
                   '🔒 Locked'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );

  const BossPage = () => (
    <div className="boss-container">
      <div className="main-container">
        <h2 className="page-title">👑 Boss Arena</h2>
        
        <div className="boss-grid">
          <div className={`boss-card ${bossStates.ironTitan.unlocked ? 'unlocked-iron' : 'locked'}`}>
            <div className="boss-header">
              <h3 className="boss-title">🏔️ The Iron Titan</h3>
              <p className="boss-description">Unlocks at Novice Rank</p>
            </div>
            <div className="boss-content">
              {bossStates.ironTitan.unlocked ? (
                <>
                  <div className="hp-container">
                    <div className="hp-label">
                      <span>HP</span>
                      <span>{bossStates.ironTitan.hp}/{bossStates.ironTitan.maxHp}</span>
                    </div>
                    <div className="hp-bar">
                      <div 
                        className="hp-fill hp-fill-red"
                        style={{ width: `${(bossStates.ironTitan.hp / bossStates.ironTitan.maxHp) * 100}%` }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => { setSelectedBoss('ironTitan'); setShowDrillSelection(true); }}
                    className={`attack-button iron ${bossStates.ironTitan.defeated ? 'defeated' : ''}`}
                    disabled={bossStates.ironTitan.defeated}
                  >
                    {bossStates.ironTitan.defeated ? '✓ Defeated' : '⚔️ Choose Attack'}
                  </button>
                </>
              ) : (
                <p className="locked-text">🔒 Locked - Reach Novice Rank</p>
              )}
            </div>
          </div>
          
          <div className={`boss-card ${bossStates.shadowSprinter.unlocked ? 'unlocked-shadow' : 'locked'}`}>
            <div className="boss-header">
              <h3 className="boss-title">🕳️ The Shadow Sprinter</h3>
              <p className="boss-description">Unlocks at Challenger Rank</p>
            </div>
            <div className="boss-content">
              {bossStates.shadowSprinter.unlocked ? (
                <>
                  <div className="hp-container">
                    <div className="hp-label">
                      <span>HP</span>
                      <span>{bossStates.shadowSprinter.hp}/{bossStates.shadowSprinter.maxHp}</span>
                    </div>
                    <div className="hp-bar">
                      <div 
                        className="hp-fill hp-fill-purple"
                        style={{ width: `${(bossStates.shadowSprinter.hp / bossStates.shadowSprinter.maxHp) * 100}%` }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => { setSelectedBoss('shadowSprinter'); setShowDrillSelection(true); }}
                    className={`attack-button shadow ${bossStates.shadowSprinter.defeated ? 'defeated' : ''}`}
                    disabled={bossStates.shadowSprinter.defeated}
                  >
                    {bossStates.shadowSprinter.defeated ? '✓ Defeated' : '⚔️ Choose Attack'}
                  </button>
                </>
              ) : (
                <p className="locked-text">🔒 Locked - Reach Challenger Rank</p>
              )}
            </div>
          </div>
          
          <div className={`boss-card ${bossStates.athlexChampion.unlocked ? 'unlocked-champion' : 'locked'}`}>
            <div className="boss-header">
              <h3 className="boss-title">👑 The Athlex Champion</h3>
              <p className="boss-description">Unlocks at Epic Rank</p>
            </div>
            <div className="boss-content">
              {bossStates.athlexChampion.unlocked ? (
                <>
                  <div className="hp-container">
                    <div className="hp-label">
                      <span>HP</span>
                      <span>{bossStates.athlexChampion.hp}/{bossStates.athlexChampion.maxHp}</span>
                    </div>
                    <div className="hp-bar">
                      <div 
                        className="hp-fill hp-fill-yellow"
                        style={{ width: `${(bossStates.athlexChampion.hp / bossStates.athlexChampion.maxHp) * 100}%` }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => { setSelectedBoss('athlexChampion'); setShowDrillSelection(true); }}
                    className={`attack-button champion ${bossStates.athlexChampion.defeated ? 'defeated' : ''}`}
                    disabled={bossStates.athlexChampion.defeated}
                  >
                    {bossStates.athlexChampion.defeated ? '✓ Defeated' : '⚔️ Choose Attack'}
                  </button>
                </>
              ) : (
                <p className="locked-text">🔒 Locked - Reach Epic Rank</p>
              )}
            </div>
          </div>
        </div>
        
        {showDrillSelection && selectedBoss && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3 className="modal-title">Choose Your Attack</h3>
              <p className="modal-description">Select any drill to damage the boss!</p>
              
              <div className="drill-selection-grid">
                {Object.entries(drills).map(([sportId, sportDrills]) => (
                  <div key={sportId} className="drill-category">
                    <h4 className="drill-category-title">{sportId}</h4>
                    {sportDrills.map(drill => {
                      const damage = getDamage(drill.difficulty);
                      return (
                        <button
                          key={drill.id}
                          onClick={() => {
                            attackBoss(drill, sportId);
                          }}
                          className={`drill-attack-button drill-${drill.difficulty}`}
                        >
                          <span>{drill.name}</span>
                          <span className="drill-attack-damage">-{damage} HP</span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              
              <button
                onClick={() => { setShowDrillSelection(false); setSelectedBoss(null); }}
                className="modal-cancel-button"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // ==================== RENDER ====================
  
  return (
    <div className="app">
      <Header />
      {showUsernameModal && <UsernameModal />}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'sport' && <SportPage />}
      {currentPage === 'profile' && <ProfilePage />}
      {currentPage === 'challenges' && <ChallengesPage />}
      {currentPage === 'bosses' && <BossPage />}
    </div>
  );
}