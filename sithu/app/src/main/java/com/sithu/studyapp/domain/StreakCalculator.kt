package com.sithu.studyapp.domain

import java.util.Calendar
import java.util.Date
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class StreakCalculator @Inject constructor() {
    
    fun calculateStreak(lastStudyDate: Long?, currentStreak: Int): Int {
        if (lastStudyDate == null) return 0
        
        val lastStudy = Date(lastStudyDate)
        val today = Date()
        val yesterday = Calendar.getInstance().apply {
            time = today
            add(Calendar.DAY_OF_MONTH, -1)
        }.time
        
        val lastStudyDay = Calendar.getInstance().apply {
            time = lastStudy
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }.time
        
        val todayDay = Calendar.getInstance().apply {
            time = today
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }.time
        
        val yesterdayDay = Calendar.getInstance().apply {
            time = yesterday
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }.time
        
        return when {
            lastStudyDay == todayDay -> currentStreak // Studied today
            lastStudyDay == yesterdayDay -> currentStreak + 1 // Studied yesterday, continue streak
            else -> 0 // Missed a day, reset streak
        }
    }
    
    fun shouldResetStreak(lastStudyDate: Long?): Boolean {
        if (lastStudyDate == null) return false
        
        val lastStudy = Date(lastStudyDate)
        val today = Date()
        val yesterday = Calendar.getInstance().apply {
            time = today
            add(Calendar.DAY_OF_MONTH, -1)
        }.time
        
        val lastStudyDay = Calendar.getInstance().apply {
            time = lastStudy
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }.time
        
        val todayDay = Calendar.getInstance().apply {
            time = today
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }.time
        
        val yesterdayDay = Calendar.getInstance().apply {
            time = yesterday
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }.time
        
        return lastStudyDay != todayDay && lastStudyDay != yesterdayDay
    }
}
