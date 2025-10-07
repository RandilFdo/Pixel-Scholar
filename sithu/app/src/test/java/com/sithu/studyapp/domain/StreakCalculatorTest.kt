package com.sithu.studyapp.domain

import org.junit.Assert.*
import org.junit.Before
import org.junit.Test
import java.util.*

class StreakCalculatorTest {
    
    private lateinit var streakCalculator: StreakCalculator
    
    @Before
    fun setUp() {
        streakCalculator = StreakCalculator()
    }
    
    @Test
    fun `calculateStreak should continue streak for consecutive days`() {
        // Given
        val yesterday = Calendar.getInstance().apply {
            add(Calendar.DAY_OF_MONTH, -1)
        }.timeInMillis
        val currentStreak = 5
        
        // When
        val result = streakCalculator.calculateStreak(yesterday, currentStreak)
        
        // Then
        assertEquals(6, result) // Should increment streak
    }
    
    @Test
    fun `calculateStreak should reset streak for missed days`() {
        // Given
        val twoDaysAgo = Calendar.getInstance().apply {
            add(Calendar.DAY_OF_MONTH, -2)
        }.timeInMillis
        val currentStreak = 5
        
        // When
        val result = streakCalculator.calculateStreak(twoDaysAgo, currentStreak)
        
        // Then
        assertEquals(0, result) // Should reset streak
    }
    
    @Test
    fun `calculateStreak should return 0 for null last study date`() {
        // Given
        val lastStudyDate: Long? = null
        val currentStreak = 5
        
        // When
        val result = streakCalculator.calculateStreak(lastStudyDate, currentStreak)
        
        // Then
        assertEquals(0, result)
    }
    
    @Test
    fun `shouldResetStreak should return true for missed days`() {
        // Given
        val twoDaysAgo = Calendar.getInstance().apply {
            add(Calendar.DAY_OF_MONTH, -2)
        }.timeInMillis
        
        // When
        val result = streakCalculator.shouldResetStreak(twoDaysAgo)
        
        // Then
        assertTrue(result)
    }
    
    @Test
    fun `shouldResetStreak should return false for consecutive days`() {
        // Given
        val yesterday = Calendar.getInstance().apply {
            add(Calendar.DAY_OF_MONTH, -1)
        }.timeInMillis
        
        // When
        val result = streakCalculator.shouldResetStreak(yesterday)
        
        // Then
        assertFalse(result)
    }
}
