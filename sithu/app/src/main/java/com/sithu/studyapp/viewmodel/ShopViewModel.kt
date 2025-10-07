package com.sithu.studyapp.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.sithu.studyapp.data.model.UserData
import com.sithu.studyapp.data.repository.UserRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class ShopViewModel @Inject constructor(
    private val userRepository: UserRepository
) : ViewModel() {
    
    private val _uiState = MutableStateFlow(ShopUiState())
    val uiState: StateFlow<ShopUiState> = _uiState.asStateFlow()
    
    init {
        observeUserData()
    }
    
    private fun observeUserData() {
        viewModelScope.launch {
            userRepository.getUserData().collect { userData ->
                userData?.let { data ->
                    _uiState.value = _uiState.value.copy(
                        userData = data
                    )
                }
            }
        }
    }
    
    fun purchaseStreakSaver() {
        viewModelScope.launch {
            val currentData = _uiState.value.userData ?: return@launch
            val streakSaverPrice = 100
            
            if (currentData.coins >= streakSaverPrice) {
                val updatedData = currentData.copy(
                    coins = currentData.coins - streakSaverPrice,
                    streakSavers = currentData.streakSavers + 1
                )
                userRepository.updateUserData(updatedData)
            }
        }
    }
    
    fun earnCoins(amount: Int) {
        viewModelScope.launch {
            val currentData = _uiState.value.userData ?: return@launch
            val updatedData = currentData.copy(
                coins = currentData.coins + amount
            )
            userRepository.updateUserData(updatedData)
        }
    }
}

data class ShopUiState(
    val userData: UserData? = null
)

data class ShopItem(
    val id: String,
    val name: String,
    val description: String,
    val price: Int,
    val type: ShopItemType
)

enum class ShopItemType {
    STREAK_SAVER,
    MONSTER_THEME,
    BACKGROUND_THEME
}
