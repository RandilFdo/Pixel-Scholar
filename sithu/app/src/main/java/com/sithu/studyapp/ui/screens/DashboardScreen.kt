package com.sithu.studyapp.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.sithu.studyapp.ui.components.MonsterCard
import com.sithu.studyapp.ui.components.StatsCard
import com.sithu.studyapp.ui.components.TimerCard
import com.sithu.studyapp.viewmodel.DashboardViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DashboardScreen(
    viewModel: DashboardViewModel = hiltViewModel()
) {
    val uiState by viewModel.uiState.collectAsState()
    
    LaunchedEffect(Unit) {
        // Initialize user data if not exists
        if (uiState.userData == null) {
            // This would be handled in the repository
        }
    }
    
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(vertical = 8.dp)
    ) {
        // Timer Card
        TimerCard(
            isRunning = uiState.isTimerRunning,
            elapsedMinutes = uiState.elapsedMinutes,
            currentSessionXp = uiState.currentSessionXp,
            onStart = { viewModel.startTimer() },
            onPause = { viewModel.pauseTimer() },
            onStop = { viewModel.stopTimer() },
            onReset = { viewModel.resetTimer() }
        )
        
        Spacer(modifier = Modifier.height(16.dp))
        
        // Stats Card
        uiState.userData?.let { userData ->
            StatsCard(
                totalXp = userData.totalXp,
                currentLevel = uiState.currentLevel,
                xpForNextLevel = uiState.xpForNextLevel,
                currentStreak = userData.currentStreak,
                longestStreak = userData.longestStreak,
                coins = userData.coins
            )
        }
        
        Spacer(modifier = Modifier.height(16.dp))
        
        // Monster Card
        uiState.userData?.let { userData ->
            MonsterCard(
                monster = com.sithu.studyapp.data.model.MonsterData.getMonsterByStage(uiState.monsterEvolutionStage),
                monsterXp = userData.monsterXp,
                monsterLevel = userData.monsterLevel,
                evolutionProgress = calculateEvolutionProgress(userData.monsterXp, uiState.monsterEvolutionStage)
            )
        }
        
        // Streak Saver Button
        uiState.userData?.let { userData ->
            if (userData.streakSavers > 0) {
                Spacer(modifier = Modifier.height(16.dp))
                
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = MaterialTheme.colorScheme.primaryContainer
                    )
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(16.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = androidx.compose.ui.Alignment.CenterVertically
                    ) {
                        Column {
                            Text(
                                text = "Streak Saver Available",
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = androidx.compose.ui.text.font.FontWeight.Bold
                            )
                            Text(
                                text = "Use to restore a broken streak",
                                style = MaterialTheme.typography.bodyMedium
                            )
                        }
                        
                        Button(
                            onClick = { viewModel.useStreakSaver() }
                        ) {
                            Text("Use (${userData.streakSavers})")
                        }
                    }
                }
            }
        }
    }
}

private fun calculateEvolutionProgress(currentXp: Int, currentStage: Int): Float {
    val nextEvolution = com.sithu.studyapp.data.model.MonsterData.getNextEvolution(currentStage)
    return if (nextEvolution != null) {
        val currentStageXp = when (currentStage) {
            0 -> 0
            1 -> 100
            else -> 500
        }
        val progress = (currentXp - currentStageXp).toFloat() / (nextEvolution.xpRequired - currentStageXp)
        progress.coerceIn(0f, 1f)
    } else {
        1f
    }
}
