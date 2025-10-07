package com.sithu.studyapp.data.dao

import androidx.room.*
import com.sithu.studyapp.data.model.UserData
import kotlinx.coroutines.flow.Flow

@Dao
interface UserDataDao {
    @Query("SELECT * FROM user_data WHERE id = 'user'")
    fun getUserData(): Flow<UserData?>
    
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertUserData(userData: UserData)
    
    @Update
    suspend fun updateUserData(userData: UserData)
    
    @Query("UPDATE user_data SET totalXp = :xp WHERE id = 'user'")
    suspend fun updateTotalXp(xp: Int)
    
    @Query("UPDATE user_data SET currentStreak = :streak WHERE id = 'user'")
    suspend fun updateCurrentStreak(streak: Int)
    
    @Query("UPDATE user_data SET lastStudyDate = :date WHERE id = 'user'")
    suspend fun updateLastStudyDate(date: Long)
    
    @Query("UPDATE user_data SET monsterXp = :xp, monsterLevel = :level, monsterEvolutionStage = :stage WHERE id = 'user'")
    suspend fun updateMonsterData(xp: Int, level: Int, stage: Int)
    
    @Query("UPDATE user_data SET coins = :coins WHERE id = 'user'")
    suspend fun updateCoins(coins: Int)
    
    @Query("UPDATE user_data SET streakSavers = :savers WHERE id = 'user'")
    suspend fun updateStreakSavers(savers: Int)
}
