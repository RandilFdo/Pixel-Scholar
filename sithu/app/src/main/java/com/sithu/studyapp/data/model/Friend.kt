package com.sithu.studyapp.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "friends")
data class Friend(
    @PrimaryKey
    val friendCode: String,
    val name: String,
    val currentStreak: Int = 0,
    val monsterName: String = "Unknown",
    val monsterEvolutionStage: Int = 0,
    val lastActive: Long = System.currentTimeMillis()
)
