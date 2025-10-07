package com.sithu.studyapp.ui.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.sithu.studyapp.ui.components.StatsCard
import com.sithu.studyapp.ui.theme.StudyGreen
import com.sithu.studyapp.viewmodel.MonsterViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MonsterScreen(
    viewModel: MonsterViewModel = hiltViewModel()
) {
    val uiState by viewModel.uiState.collectAsState()
    
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(vertical = 8.dp)
    ) {
        // Monster Display
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            elevation = CardDefaults.cardElevation(defaultElevation = 8.dp)
        ) {
            Column(
                modifier = Modifier.padding(24.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                uiState.currentMonster?.let { monster ->
                    Image(
                        painter = painterResource(id = monster.imageResource),
                        contentDescription = monster.name,
                        modifier = Modifier
                            .size(200.dp)
                            .padding(16.dp)
                    )
                    
                    Text(
                        text = monster.name,
                        style = MaterialTheme.typography.headlineMedium,
                        fontWeight = FontWeight.Bold
                    )
                    
                    Text(
                        text = monster.description,
                        style = MaterialTheme.typography.bodyLarge,
                        textAlign = TextAlign.Center,
                        color = Color.Gray
                    )
                    
                    Spacer(modifier = Modifier.height(16.dp))
                    
                    // Monster Stats
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceEvenly
                    ) {
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            Text(
                                text = "Level",
                                style = MaterialTheme.typography.bodyMedium
                            )
                            Text(
                                text = "${uiState.userData?.monsterLevel ?: 1}",
                                style = MaterialTheme.typography.titleLarge,
                                fontWeight = FontWeight.Bold,
                                color = StudyGreen
                            )
                        }
                        
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            Text(
                                text = "XP",
                                style = MaterialTheme.typography.bodyMedium
                            )
                            Text(
                                text = "${uiState.userData?.monsterXp ?: 0}",
                                style = MaterialTheme.typography.titleLarge,
                                fontWeight = FontWeight.Bold,
                                color = StudyGreen
                            )
                        }
                        
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            Text(
                                text = "Stage",
                                style = MaterialTheme.typography.bodyMedium
                            )
                            Text(
                                text = "${uiState.monsterEvolutionStage + 1}",
                                style = MaterialTheme.typography.titleLarge,
                                fontWeight = FontWeight.Bold,
                                color = StudyGreen
                            )
                        }
                    }
                } ?: run {
                    Text(
                        text = "No monster available",
                        style = MaterialTheme.typography.bodyLarge,
                        color = Color.Gray
                    )
                }
            }
        }
        
        // Evolution Progress
        if (uiState.nextEvolution != null) {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp),
                colors = CardDefaults.cardColors(
                    containerColor = MaterialTheme.colorScheme.primaryContainer
                )
            ) {
                Column(
                    modifier = Modifier.padding(20.dp)
                ) {
                    Text(
                        text = "Next Evolution: ${uiState.nextEvolution.name}",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold
                    )
                    
                    Spacer(modifier = Modifier.height(8.dp))
                    
                    Text(
                        text = "Progress to next evolution",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    
                    Spacer(modifier = Modifier.height(8.dp))
                    
                    LinearProgressIndicator(
                        progress = { uiState.evolutionProgress },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(12.dp),
                        color = StudyGreen,
                        trackColor = MaterialTheme.colorScheme.surfaceVariant
                    )
                    
                    Spacer(modifier = Modifier.height(8.dp))
                    
                    Text(
                        text = "${(uiState.evolutionProgress * 100).toInt()}% complete",
                        style = MaterialTheme.typography.bodySmall,
                        color = Color.Gray
                    )
                }
            }
        } else {
            // Max evolution reached
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp),
                colors = CardDefaults.cardColors(
                    containerColor = StudyGreen.copy(alpha = 0.1f)
                )
            ) {
                Column(
                    modifier = Modifier.padding(20.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text(
                        text = "🎉 Max Evolution Reached! 🎉",
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold,
                        color = StudyGreen
                    )
                    
                    Text(
                        text = "Your monster has reached its final form!",
                        style = MaterialTheme.typography.bodyLarge,
                        textAlign = TextAlign.Center
                    )
                }
            }
        }
        
        // User Stats
        uiState.userData?.let { userData ->
            Spacer(modifier = Modifier.height(16.dp))
            
            StatsCard(
                totalXp = userData.totalXp,
                currentLevel = userData.currentLevel,
                xpForNextLevel = 100 - (userData.totalXp % 100),
                currentStreak = userData.currentStreak,
                longestStreak = userData.longestStreak,
                coins = userData.coins
            )
        }
    }
}
