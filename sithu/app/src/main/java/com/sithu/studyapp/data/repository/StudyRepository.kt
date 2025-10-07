package com.sithu.studyapp.data.repository

import com.sithu.studyapp.data.dao.StudyLogDao
import com.sithu.studyapp.data.model.StudyLog
import kotlinx.coroutines.flow.Flow
import java.util.Date
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class StudyRepository @Inject constructor(
    private val studyLogDao: StudyLogDao
) {
    fun getAllStudyLogs(): Flow<List<StudyLog>> = studyLogDao.getAllStudyLogs()
    
    fun getStudyLogsByDateRange(startDate: Date, endDate: Date): Flow<List<StudyLog>> =
        studyLogDao.getStudyLogsByDateRange(startDate, endDate)
    
    fun getTodayStudyLogs(): Flow<List<StudyLog>> = studyLogDao.getTodayStudyLogs()
    
    suspend fun getTodayTotalMinutes(): Int = studyLogDao.getTodayTotalMinutes() ?: 0
    
    suspend fun getTotalXpEarned(): Int = studyLogDao.getTotalXpEarned() ?: 0
    
    suspend fun insertStudyLog(studyLog: StudyLog) = studyLogDao.insertStudyLog(studyLog)
    
    suspend fun deleteStudyLog(studyLog: StudyLog) = studyLogDao.deleteStudyLog(studyLog)
    
    suspend fun deleteAllStudyLogs() = studyLogDao.deleteAllStudyLogs()
}
