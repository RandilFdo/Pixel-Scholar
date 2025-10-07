package com.sithu.studyapp.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey
import java.util.Date

@Entity(tableName = "study_logs")
data class StudyLog(
    @PrimaryKey
    val id: String,
    val date: Date,
    val durationMinutes: Int,
    val xpEarned: Int,
    val subject: String? = null
)
