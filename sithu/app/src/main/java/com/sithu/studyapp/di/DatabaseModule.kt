package com.sithu.studyapp.di

import android.content.Context
import androidx.room.Room
import com.sithu.studyapp.data.dao.FriendDao
import com.sithu.studyapp.data.dao.StudyLogDao
import com.sithu.studyapp.data.dao.UserDataDao
import com.sithu.studyapp.data.database.AppDatabase
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object DatabaseModule {
    
    @Provides
    @Singleton
    fun provideAppDatabase(@ApplicationContext context: Context): AppDatabase {
        return Room.databaseBuilder(
            context.applicationContext,
            AppDatabase::class.java,
            "sithu_database"
        ).build()
    }
    
    @Provides
    fun provideStudyLogDao(database: AppDatabase): StudyLogDao {
        return database.studyLogDao()
    }
    
    @Provides
    fun provideUserDataDao(database: AppDatabase): UserDataDao {
        return database.userDataDao()
    }
    
    @Provides
    fun provideFriendDao(database: AppDatabase): FriendDao {
        return database.friendDao()
    }
}
