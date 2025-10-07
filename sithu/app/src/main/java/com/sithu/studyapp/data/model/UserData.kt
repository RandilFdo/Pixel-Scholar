package com.sithu.studyapp.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "user_data")
data class UserData(
    @PrimaryKey
    val id: String = "user",
    val totalXp: Int = 0,
    val currentLevel: Int = 1,
    val currentStreak: Int = 0,
    val longestStreak: Int = 0,
    val lastStudyDate: Long? = null,
    val selectedMonsterId: String = "starter",
    val monsterXp: Int = 0,
    val monsterLevel: Int = 1,
    val monsterEvolutionStage: Int = 0,
    val coins: Int = 0,
    val streakSavers: Int = 0
)
