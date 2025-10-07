package com.sithu.studyapp.data.database

import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.TypeConverters
import android.content.Context
import com.sithu.studyapp.data.converters.Converters
import com.sithu.studyapp.data.dao.FriendDao
import com.sithu.studyapp.data.dao.StudyLogDao
import com.sithu.studyapp.data.dao.UserDataDao
import com.sithu.studyapp.data.model.Friend
import com.sithu.studyapp.data.model.StudyLog
import com.sithu.studyapp.data.model.UserData

@Database(
    entities = [StudyLog::class, UserData::class, Friend::class],
    version = 1,
    exportSchema = false
)
@TypeConverters(Converters::class)
abstract class AppDatabase : RoomDatabase() {
    abstract fun studyLogDao(): StudyLogDao
    abstract fun userDataDao(): UserDataDao
    abstract fun friendDao(): FriendDao

    companion object {
        @Volatile
        private var INSTANCE: AppDatabase? = null

        fun getDatabase(context: Context): AppDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    AppDatabase::class.java,
                    "sithu_database"
                ).build()
                INSTANCE = instance
                instance
            }
        }
    }
}
