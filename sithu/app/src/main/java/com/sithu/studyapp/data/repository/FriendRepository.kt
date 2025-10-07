package com.sithu.studyapp.data.repository

import com.sithu.studyapp.data.dao.FriendDao
import com.sithu.studyapp.data.model.Friend
import kotlinx.coroutines.flow.Flow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class FriendRepository @Inject constructor(
    private val friendDao: FriendDao
) {
    fun getAllFriends(): Flow<List<Friend>> = friendDao.getAllFriends()
    
    suspend fun getFriendByCode(code: String): Friend? = friendDao.getFriendByCode(code)
    
    suspend fun insertFriend(friend: Friend) = friendDao.insertFriend(friend)
    
    suspend fun deleteFriend(friend: Friend) = friendDao.deleteFriend(friend)
    
    suspend fun deleteAllFriends() = friendDao.deleteAllFriends()
}
