package com.sithu.studyapp.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.sithu.studyapp.data.model.Monster
import com.sithu.studyapp.data.model.MonsterData
import com.sithu.studyapp.data.model.UserData
import com.sithu.studyapp.data.repository.UserRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import javax.inject.Inject

@HiltViewModel
class MonsterViewModel @Inject constructor(
    private val userRepository: UserRepository
) : ViewModel() {
    
    private val _uiState = MutableStateFlow(MonsterUiState())
    val uiState: StateFlow<MonsterUiState> = _uiState.asStateFlow()
    
    init {
        observeUserData()
    }
    
    private fun observeUserData() {
        viewModelScope.launch {
            userRepository.getUserData().collect { userData ->
                userData?.let { data ->
                    val currentMonster = MonsterData.getMonsterByStage(data.monsterEvolutionStage)
                    val nextEvolution = MonsterData.getNextEvolution(data.monsterEvolutionStage)
                    
                    _uiState.value = _uiState.value.copy(
                        userData = data,
                        currentMonster = currentMonster,
                        nextEvolution = nextEvolution,
                        evolutionProgress = calculateEvolutionProgress(data.monsterXp, data.monsterEvolutionStage)
                    )
                }
            }
        }
    }
    
    private fun calculateEvolutionProgress(currentXp: Int, currentStage: Int): Float {
        val nextEvolution = MonsterData.getNextEvolution(currentStage)
        return if (nextEvolution != null) {
            val currentStageXp = when (currentStage) {
                0 -> 0
                1 -> 100
                else -> 500
            }
            val progress = (currentXp - currentStageXp).toFloat() / (nextEvolution.xpRequired - currentStageXp)
            progress.coerceIn(0f, 1f)
        } else {
            1f // Max evolution reached
        }
    }
}

data class MonsterUiState(
    val userData: UserData? = null,
    val currentMonster: Monster? = null,
    val nextEvolution: Monster? = null,
    val evolutionProgress: Float = 0f
)
