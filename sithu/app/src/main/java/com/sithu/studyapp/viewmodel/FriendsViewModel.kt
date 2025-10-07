package com.sithu.studyapp.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.sithu.studyapp.data.model.Friend
import com.sithu.studyapp.data.model.UserData
import com.sithu.studyapp.data.repository.FriendRepository
import com.sithu.studyapp.data.repository.UserRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class FriendsViewModel @Inject constructor(
    private val friendRepository: FriendRepository,
    private val userRepository: UserRepository
) : ViewModel() {
    
    private val _uiState = MutableStateFlow(FriendsUiState())
    val uiState: StateFlow<FriendsUiState> = _uiState.asStateFlow()
    
    init {
        observeFriends()
        observeUserData()
    }
    
    private fun observeFriends() {
        viewModelScope.launch {
            friendRepository.getAllFriends().collect { friends ->
                _uiState.value = _uiState.value.copy(
                    friends = friends
                )
            }
        }
    }
    
    private fun observeUserData() {
        viewModelScope.launch {
            userRepository.getUserData().collect { userData ->
                userData?.let { data ->
                    _uiState.value = _uiState.value.copy(
                        userData = data,
                        userFriendCode = generateFriendCode(data)
                    )
                }
            }
        }
    }
    
    fun addFriend(friendCode: String) {
        viewModelScope.launch {
            if (friendCode.isNotBlank()) {
                // For demo purposes, create a mock friend
                val mockFriend = Friend(
                    friendCode = friendCode,
                    name = "Friend $friendCode",
                    currentStreak = (1..30).random(),
                    monsterName = "Study Sprite",
                    monsterEvolutionStage = (0..2).random()
                )
                friendRepository.insertFriend(mockFriend)
            }
        }
    }
    
    fun removeFriend(friend: Friend) {
        viewModelScope.launch {
            friendRepository.deleteFriend(friend)
        }
    }
    
    private fun generateFriendCode(userData: UserData): String {
        // Generate a simple friend code based on user data
        val base = userData.totalXp + userData.currentStreak
        return "SITHU${String.format("%04d", base % 10000)}"
    }
}

data class FriendsUiState(
    val friends: List<Friend> = emptyList(),
    val userData: UserData? = null,
    val userFriendCode: String = "",
    val isLoading: Boolean = false
)
