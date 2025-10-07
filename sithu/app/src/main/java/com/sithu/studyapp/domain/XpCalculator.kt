package com.sithu.studyapp.domain

import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class XpCalculator @Inject constructor() {
    
    companion object {
        private const val XP_PER_MINUTE = 1
        private const val BONUS_XP_THRESHOLD = 30 // minutes
        private const val BONUS_MULTIPLIER = 1.5
    }
    
    fun calculateXpForMinutes(minutes: Int): Int {
        if (minutes <= 0) return 0
        
        val baseXp = minutes * XP_PER_MINUTE
        
        // Bonus XP for longer study sessions
        return if (minutes >= BONUS_XP_THRESHOLD) {
            (baseXp * BONUS_MULTIPLIER).toInt()
        } else {
            baseXp
        }
    }
    
    fun calculateLevelFromXp(totalXp: Int): Int {
        return (totalXp / 100) + 1 // Every 100 XP = 1 level
    }
    
    fun calculateXpForNextLevel(currentXp: Int): Int {
        val currentLevel = calculateLevelFromXp(currentXp)
        val xpForNextLevel = currentLevel * 100
        return xpForNextLevel - currentXp
    }
    
    fun calculateMonsterEvolutionStage(monsterXp: Int): Int {
        return when {
            monsterXp >= 500 -> 2 // Final evolution
            monsterXp >= 100 -> 1 // Mid evolution
            else -> 0 // Starter
        }
    }
}
