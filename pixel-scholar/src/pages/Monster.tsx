import React, { memo } from 'react';
import { useApp } from '../context/AppContext';
import { useBackground } from '../hooks/useBackground';

const Monster: React.FC = () => {
  const { state, dispatch } = useApp();
  const { backgroundClass, backgroundStyle } = useBackground();

  const getLevel = (xp: number) => {
    return Math.floor(xp / 100) + 1;
  };

  const getXPForNextLevel = (xp: number) => {
    const currentLevel = getLevel(xp);
    return currentLevel * 100;
  };

  const getXPProgress = (xp: number) => {
    const currentLevel = getLevel(xp);
    const xpForCurrentLevel = (currentLevel - 1) * 100;
    const xpForNextLevel = currentLevel * 100;
    const progress = ((xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;
    return Math.min(progress, 100);
  };


  const getRarityBadge = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-700';
      case 'unrare': return 'bg-green-100 text-green-700';
      case 'rare': return 'bg-blue-100 text-blue-700';
      case 'ultra-rare': return 'bg-purple-100 text-purple-700';
      case 'ancient': return 'bg-orange-100 text-orange-700';
      case 'mystic': return 'bg-pink-100 text-pink-700';
      case 'legendary': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const currentMonster = state.monsters.find(m => m.id === state.currentMonster);
  const unlockedMonsters = state.monsters.filter(m => m.unlocked);
  const lockedMonsters = state.monsters.filter(m => !m.unlocked);
  const currentLevel = getLevel(state.xp);

  // Check for new monster unlocks
  React.useEffect(() => {
    state.monsters.forEach(monster => {
      if (!monster.unlocked && currentLevel >= monster.levelRequired) {
        dispatch({ type: 'UNLOCK_MONSTER', payload: monster.id });
      }
    });
  }, [currentLevel, state.monsters, dispatch]);

  return (
    <div className={`min-h-screen p-6 ${backgroundClass}`} style={backgroundStyle} data-theme={state.theme}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl pixel-text-gradient mb-4">MONSTER COLLECTION</h1>
          <p className="text-theme-secondary text-lg">Collect and evolve your study companions!</p>
        </div>

        {/* Current Monster Display */}
        {currentMonster && (
          <div className="pixel-card p-8 mb-8 text-center">
            <h2 className="text-2xl text-theme-primary mb-4">CURRENT MONSTER</h2>
            <div className="flex flex-col items-center">
              <img 
                src={currentMonster.sprite} 
                alt={currentMonster.name}
                className="w-32 h-32 object-contain mb-4 pixel-border"
                style={{ imageRendering: 'pixelated' }}
              />
              <h3 className="text-xl text-gray-900 font-bold mb-2">{currentMonster.name}</h3>
              <p className="text-gray-700 mb-4 max-w-md">{currentMonster.description}</p>
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-2 py-1 pixel-border text-xs font-bold ${getRarityBadge(currentMonster.rarity)}`}>
                  {currentMonster.rarity.toUpperCase()}
                </span>
                {currentMonster.isEvolution && (
                  <span className="px-2 py-1 pixel-border text-xs font-bold bg-blue-100 text-blue-700">
                    STAGE {currentMonster.evolutionStage}
                  </span>
                )}
              </div>
              
              {/* Level and XP Progress */}
              <div className="w-full max-w-md">
                <div className="flex justify-between text-sm text-theme-secondary mb-2">
                  <span>Level {currentLevel}</span>
                  <span>{state.xp} / {getXPForNextLevel(state.xp)} XP</span>
                </div>
                <div className="progress-bar-pixel">
                  <div 
                    className="progress-fill"
                    style={{ width: `${getXPProgress(state.xp)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Unlocked Monsters */}
        {unlockedMonsters.length > 1 && (
          <div className="pixel-card p-6 mb-8">
            <h2 className="text-2xl text-theme-primary mb-6">UNLOCKED MONSTERS</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {unlockedMonsters.map((monster) => (
                <div
                  key={monster.id}
                  className={`pixel-card p-4 text-center cursor-pointer transition-all ${
                    monster.id === state.currentMonster 
                      ? 'bg-green-100 border-green-400' 
                      : 'bg-white hover:bg-gray-50'
                  }`}
                  onClick={() => dispatch({ type: 'SET_CURRENT_MONSTER', payload: monster.id })}
                >
                  <img 
                    src={monster.sprite} 
                    alt={monster.name}
                    className="w-16 h-16 object-contain mx-auto mb-2 pixel-border"
                    style={{ imageRendering: 'pixelated' }}
                  />
                  <h3 className="text-sm font-bold text-theme-primary mb-1">{monster.name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <span className={`px-1 py-0.5 pixel-border text-xs font-bold ${getRarityBadge(monster.rarity)}`}>
                      {monster.rarity.toUpperCase()}
                    </span>
                    {monster.isEvolution && (
                      <span className="px-1 py-0.5 pixel-border text-xs font-bold bg-blue-100 text-blue-700">
                        S{monster.evolutionStage}
                      </span>
                    )}
                  </div>
                  {monster.id === state.currentMonster && (
                    <div className="text-xs text-green-600 font-bold">ACTIVE</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locked Monsters */}
        {lockedMonsters.length > 0 && (
          <div className="pixel-card p-6">
            <h2 className="text-2xl text-theme-primary mb-6">UNLOCKABLE MONSTERS</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {lockedMonsters.map((monster) => (
                <div
                  key={monster.id}
                  className="pixel-card p-4 text-center opacity-60"
                >
                  <div className="w-16 h-16 bg-gray-200 pixel-border flex items-center justify-center mb-2">
                    <span className="text-2xl">🔒</span>
                  </div>
                  <h3 className="text-sm font-bold text-theme-primary mb-1">{monster.name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <span className={`px-1 py-0.5 pixel-border text-xs font-bold ${getRarityBadge(monster.rarity)}`}>
                      {monster.rarity.toUpperCase()}
                    </span>
                    {monster.isEvolution && (
                      <span className="px-1 py-0.5 pixel-border text-xs font-bold bg-blue-100 text-blue-700">
                        S{monster.evolutionStage}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-theme-secondary">
                    Unlock at Level {monster.levelRequired}
                  </div>
                  <div className="text-xs text-theme-secondary">
                    {monster.levelRequired - currentLevel > 0 
                      ? `${monster.levelRequired - currentLevel} levels to go`
                      : 'Ready to unlock!'
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="pixel-card p-6 mt-8">
          <h2 className="text-2xl text-theme-primary mb-4">COLLECTION STATS</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-theme-primary">{unlockedMonsters.length}</div>
              <div className="text-sm text-theme-secondary">Unlocked</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-theme-primary">{state.monsters.length}</div>
              <div className="text-sm text-theme-secondary">Total</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-theme-primary">{currentLevel}</div>
              <div className="text-sm text-theme-secondary">Your Level</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-theme-primary">{state.xp}</div>
              <div className="text-sm text-theme-secondary">Total XP</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Monster);