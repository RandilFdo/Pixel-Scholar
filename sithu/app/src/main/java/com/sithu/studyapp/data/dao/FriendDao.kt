package com.sithu.studyapp.data.dao

import androidx.room.*
import com.sithu.studyapp.data.model.Friend
import kotlinx.coroutines.flow.Flow

@Dao
interface FriendDao {
    @Query("SELECT * FROM friends ORDER BY currentStreak DESC")
    fun getAllFriends(): Flow<List<Friend>>
    
    @Query("SELECT * FROM friends WHERE friendCode = :code")
    suspend fun getFriendByCode(code: String): Friend?
    
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertFriend(friend: Friend)
    
    @Delete
    suspend fun deleteFriend(friend: Friend)
    
    @Query("DELETE FROM friends")
    suspend fun deleteAllFriends()
}
