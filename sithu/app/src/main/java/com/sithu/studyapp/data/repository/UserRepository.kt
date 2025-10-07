package com.sithu.studyapp.data.repository

import com.sithu.studyapp.data.dao.UserDataDao
import com.sithu.studyapp.data.model.UserData
import kotlinx.coroutines.flow.Flow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class UserRepository @Inject constructor(
    private val userDataDao: UserDataDao
) {
    fun getUserData(): Flow<UserData?> = userDataDao.getUserData()
    
    suspend fun insertUserData(userData: UserData) = userDataDao.insertUserData(userData)
    
    suspend fun updateUserData(userData: UserData) = userDataDao.updateUserData(userData)
    
    suspend fun updateTotalXp(xp: Int) = userDataDao.updateTotalXp(xp)
    
    suspend fun updateCurrentStreak(streak: Int) = userDataDao.updateCurrentStreak(streak)
    
    suspend fun updateLastStudyDate(date: Long) = userDataDao.updateLastStudyDate(date)
    
    suspend fun updateMonsterData(xp: Int, level: Int, stage: Int) = 
        userDataDao.updateMonsterData(xp, level, stage)
    
    suspend fun updateCoins(coins: Int) = userDataDao.updateCoins(coins)
    
    suspend fun updateStreakSavers(savers: Int) = userDataDao.updateStreakSavers(savers)
}
