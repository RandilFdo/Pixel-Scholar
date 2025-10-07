package com.sithu.studyapp.domain

import org.junit.Assert.*
import org.junit.Before
import org.junit.Test

class XpCalculatorTest {
    
    private lateinit var xpCalculator: XpCalculator
    
    @Before
    fun setUp() {
        xpCalculator = XpCalculator()
    }
    
    @Test
    fun `calculateXpForMinutes should return correct XP for basic study time`() {
        // Given
        val minutes = 30
        
        // When
        val result = xpCalculator.calculateXpForMinutes(minutes)
        
        // Then
        assertEquals(30, result)
    }
    
    @Test
    fun `calculateXpForMinutes should return bonus XP for long study sessions`() {
        // Given
        val minutes = 60 // 1 hour
        
        // When
        val result = xpCalculator.calculateXpForMinutes(minutes)
        
        // Then
        assertEquals(90, result) // 60 * 1.5 = 90
    }
    
    @Test
    fun `calculateXpForMinutes should return 0 for zero or negative minutes`() {
        // Given
        val zeroMinutes = 0
        val negativeMinutes = -10
        
        // When
        val zeroResult = xpCalculator.calculateXpForMinutes(zeroMinutes)
        val negativeResult = xpCalculator.calculateXpForMinutes(negativeMinutes)
        
        // Then
        assertEquals(0, zeroResult)
        assertEquals(0, negativeResult)
    }
    
    @Test
    fun `calculateLevelFromXp should return correct level`() {
        // Given
        val xp = 250
        
        // When
        val result = xpCalculator.calculateLevelFromXp(xp)
        
        // Then
        assertEquals(3, result) // 250 / 100 + 1 = 3
    }
    
    @Test
    fun `calculateXpForNextLevel should return correct XP needed`() {
        // Given
        val currentXp = 150
        
        // When
        val result = xpCalculator.calculateXpForNextLevel(currentXp)
        
        // Then
        assertEquals(50, result) // Level 2 needs 200 XP, so 200 - 150 = 50
    }
    
    @Test
    fun `calculateMonsterEvolutionStage should return correct stage`() {
        // Given
        val lowXp = 50
        val midXp = 150
        val highXp = 600
        
        // When
        val lowResult = xpCalculator.calculateMonsterEvolutionStage(lowXp)
        val midResult = xpCalculator.calculateMonsterEvolutionStage(midXp)
        val highResult = xpCalculator.calculateMonsterEvolutionStage(highXp)
        
        // Then
        assertEquals(0, lowResult) // Starter
        assertEquals(1, midResult) // Mid evolution
        assertEquals(2, highResult) // Final evolution
    }
}
