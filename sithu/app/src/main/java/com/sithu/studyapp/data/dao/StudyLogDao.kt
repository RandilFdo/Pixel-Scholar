package com.sithu.studyapp.data.dao

import androidx.room.*
import com.sithu.studyapp.data.model.StudyLog
import kotlinx.coroutines.flow.Flow
import java.util.Date

@Dao
interface StudyLogDao {
    @Query("SELECT * FROM study_logs ORDER BY date DESC")
    fun getAllStudyLogs(): Flow<List<StudyLog>>
    
    @Query("SELECT * FROM study_logs WHERE date >= :startDate AND date <= :endDate ORDER BY date DESC")
    fun getStudyLogsByDateRange(startDate: Date, endDate: Date): Flow<List<StudyLog>>
    
    @Query("SELECT * FROM study_logs WHERE date(date/1000, 'unixepoch') = date('now')")
    fun getTodayStudyLogs(): Flow<List<StudyLog>>
    
    @Query("SELECT SUM(durationMinutes) FROM study_logs WHERE date(date/1000, 'unixepoch') = date('now')")
    suspend fun getTodayTotalMinutes(): Int?
    
    @Query("SELECT SUM(xpEarned) FROM study_logs")
    suspend fun getTotalXpEarned(): Int?
    
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertStudyLog(studyLog: StudyLog)
    
    @Delete
    suspend fun deleteStudyLog(studyLog: StudyLog)
    
    @Query("DELETE FROM study_logs")
    suspend fun deleteAllStudyLogs()
}
