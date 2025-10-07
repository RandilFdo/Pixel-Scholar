package com.sithu.studyapp.domain

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class StudyTimer @Inject constructor() {
    private val _isRunning = MutableStateFlow(false)
    val isRunning: StateFlow<Boolean> = _isRunning.asStateFlow()
    
    private val _elapsedTime = MutableStateFlow(0L)
    val elapsedTime: StateFlow<Long> = _elapsedTime.asStateFlow()
    
    private var startTime: Long = 0L
    
    fun startTimer() {
        if (!_isRunning.value) {
            startTime = System.currentTimeMillis()
            _isRunning.value = true
        }
    }
    
    fun pauseTimer() {
        if (_isRunning.value) {
            _elapsedTime.value += System.currentTimeMillis() - startTime
            _isRunning.value = false
        }
    }
    
    fun stopTimer() {
        if (_isRunning.value) {
            _elapsedTime.value += System.currentTimeMillis() - startTime
        }
        _isRunning.value = false
    }
    
    fun resetTimer() {
        _isRunning.value = false
        _elapsedTime.value = 0L
        startTime = 0L
    }
    
    fun getCurrentElapsedTime(): Long {
        return if (_isRunning.value) {
            _elapsedTime.value + (System.currentTimeMillis() - startTime)
        } else {
            _elapsedTime.value
        }
    }
    
    fun getElapsedMinutes(): Int {
        return (getCurrentElapsedTime() / 60000).toInt()
    }
}
