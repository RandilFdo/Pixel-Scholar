package com.sithu.studyapp.ui.components

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.sithu.studyapp.ui.theme.StudyBlue
import com.sithu.studyapp.ui.theme.StudyGreen
import com.sithu.studyapp.ui.theme.StudyOrange

@Composable
fun StatsCard(
    totalXp: Int,
    currentLevel: Int,
    xpForNextLevel: Int,
    currentStreak: Int,
    longestStreak: Int,
    coins: Int
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp),
        shape = RoundedCornerShape(16.dp),
        elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
    ) {
        Column(
            modifier = Modifier.padding(20.dp)
        ) {
            Text(
                text = "Your Progress",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            
            Spacer(modifier = Modifier.height(16.dp))
            
            // Level and XP
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column {
                    Text(
                        text = "Level $currentLevel",
                        style = MaterialTheme.typography.bodyLarge,
                        fontWeight = FontWeight.Bold,
                        color = StudyBlue
                    )
                    Text(
                        text = "$totalXp XP",
                        style = MaterialTheme.typography.bodyMedium
                    )
                }
                
                Column(horizontalAlignment = Alignment.End) {
                    Text(
                        text = "Next Level",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    Text(
                        text = "$xpForNextLevel XP",
                        style = MaterialTheme.typography.bodyMedium,
                        color = StudyOrange
                    )
                }
            }
            
            Spacer(modifier = Modifier.height(16.dp))
            
            // XP Progress Bar
            LinearProgressIndicator(
                progress = { (totalXp % 100) / 100f },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(8.dp),
                color = StudyGreen,
                trackColor = MaterialTheme.colorScheme.surfaceVariant
            )
            
            Spacer(modifier = Modifier.height(16.dp))
            
            // Streaks and Coins
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column {
                    Text(
                        text = "Current Streak",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    Text(
                        text = "$currentStreak days",
                        style = MaterialTheme.typography.bodyLarge,
                        fontWeight = FontWeight.Bold,
                        color = StudyGreen
                    )
                }
                
                Column {
                    Text(
                        text = "Longest Streak",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    Text(
                        text = "$longestStreak days",
                        style = MaterialTheme.typography.bodyLarge,
                        fontWeight = FontWeight.Bold,
                        color = StudyBlue
                    )
                }
                
                Column {
                    Text(
                        text = "Coins",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    Text(
                        text = "$coins",
                        style = MaterialTheme.typography.bodyLarge,
                        fontWeight = FontWeight.Bold,
                        color = StudyOrange
                    )
                }
            }
        }
    }
}
