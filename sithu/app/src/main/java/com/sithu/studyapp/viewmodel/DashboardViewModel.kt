package com.sithu.studyapp.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.sithu.studyapp.data.model.StudyLog
import com.sithu.studyapp.data.model.UserData
import com.sithu.studyapp.data.repository.StudyRepository
import com.sithu.studyapp.data.repository.UserRepository
import com.sithu.studyapp.domain.StudyTimer
import com.sithu.studyapp.domain.StreakCalculator
import com.sithu.studyapp.domain.XpCalculator
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import java.util.*
import javax.inject.Inject

@HiltViewModel
class DashboardViewModel @Inject constructor(
    private val studyRepository: StudyRepository,
    private val userRepository: UserRepository,
    private val studyTimer: StudyTimer,
    private val xpCalculator: XpCalculator,
    private val streakCalculator: StreakCalculator
) : ViewModel() {
    
    private val _uiState = MutableStateFlow(DashboardUiState())
    val uiState: StateFlow<DashboardUiState> = _uiState.asStateFlow()
    
    init {
        observeUserData()
        observeStudyTimer()
    }
    
    private fun observeUserData() {
        viewModelScope.launch {
            userRepository.getUserData().collect { userData ->
                userData?.let { data ->
                    _uiState.value = _uiState.value.copy(
                        userData = data,
                        currentLevel = xpCalculator.calculateLevelFromXp(data.totalXp),
                        xpForNextLevel = xpCalculator.calculateXpForNextLevel(data.totalXp),
                        monsterEvolutionStage = xpCalculator.calculateMonsterEvolutionStage(data.monsterXp)
                    )
                }
            }
        }
    }
    
    private fun observeStudyTimer() {
        viewModelScope.launch {
            combine(
                studyTimer.isRunning,
                studyTimer.elapsedTime
            ) { isRunning, elapsedTime ->
                val minutes = (elapsedTime / 60000).toInt()
                val xpEarned = xpCalculator.calculateXpForMinutes(minutes)
                
                _uiState.value = _uiState.value.copy(
                    isTimerRunning = isRunning,
                    elapsedMinutes = minutes,
                    currentSessionXp = xpEarned
                )
            }.collect { }
        }
    }
    
    fun startTimer() {
        studyTimer.startTimer()
    }
    
    fun pauseTimer() {
        studyTimer.pauseTimer()
    }
    
    fun stopTimer() {
        studyTimer.stopTimer()
        saveStudySession()
    }
    
    fun resetTimer() {
        studyTimer.resetTimer()
        _uiState.value = _uiState.value.copy(
            currentSessionXp = 0
        )
    }
    
    private fun saveStudySession() {
        viewModelScope.launch {
            val currentData = _uiState.value.userData ?: return@launch
            val minutes = _uiState.value.elapsedMinutes
            val xpEarned = _uiState.value.currentSessionXp
            
            if (minutes > 0) {
                // Save study log
                val studyLog = StudyLog(
                    id = UUID.randomUUID().toString(),
                    date = Date(),
                    durationMinutes = minutes,
                    xpEarned = xpEarned
                )
                studyRepository.insertStudyLog(studyLog)
                
                // Update user data
                val newTotalXp = currentData.totalXp + xpEarned
                val newMonsterXp = currentData.monsterXp + xpEarned
                val newMonsterLevel = xpCalculator.calculateLevelFromXp(newMonsterXp)
                val newMonsterStage = xpCalculator.calculateMonsterEvolutionStage(newMonsterXp)
                
                // Calculate streak
                val newStreak = streakCalculator.calculateStreak(
                    currentData.lastStudyDate,
                    currentData.currentStreak
                )
                
                val updatedUserData = currentData.copy(
                    totalXp = newTotalXp,
                    currentLevel = xpCalculator.calculateLevelFromXp(newTotalXp),
                    currentStreak = newStreak,
                    lastStudyDate = System.currentTimeMillis(),
                    monsterXp = newMonsterXp,
                    monsterLevel = newMonsterLevel,
                    monsterEvolutionStage = newMonsterStage,
                    longestStreak = maxOf(currentData.longestStreak, newStreak)
                )
                
                userRepository.updateUserData(updatedUserData)
                
                // Reset timer
                studyTimer.resetTimer()
                _uiState.value = _uiState.value.copy(
                    currentSessionXp = 0,
                    elapsedMinutes = 0
                )
            }
        }
    }
    
    fun useStreakSaver() {
        viewModelScope.launch {
            val currentData = _uiState.value.userData ?: return@launch
            if (currentData.streakSavers > 0) {
                val updatedData = currentData.copy(
                    streakSavers = currentData.streakSavers - 1,
                    currentStreak = currentData.currentStreak + 1
                )
                userRepository.updateUserData(updatedData)
            }
        }
    }
}

data class DashboardUiState(
    val userData: UserData? = null,
    val isTimerRunning: Boolean = false,
    val elapsedMinutes: Int = 0,
    val currentSessionXp: Int = 0,
    val currentLevel: Int = 1,
    val xpForNextLevel: Int = 100,
    val monsterEvolutionStage: Int = 0
)
