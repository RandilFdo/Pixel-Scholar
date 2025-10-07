package com.sithu.studyapp.ui.components

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.sithu.studyapp.data.model.Monster
import com.sithu.studyapp.ui.theme.StudyGreen

@Composable
fun MonsterCard(
    monster: Monster?,
    monsterXp: Int,
    monsterLevel: Int,
    evolutionProgress: Float
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        shape = RoundedCornerShape(16.dp),
        elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
    ) {
        Column(
            modifier = Modifier.padding(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(
                text = "Your Monster",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            
            Spacer(modifier = Modifier.height(16.dp))
            
            // Monster Image
            if (monster != null) {
                Image(
                    painter = painterResource(id = monster.imageResource),
                    contentDescription = monster.name,
                    modifier = Modifier
                        .size(120.dp)
                        .padding(8.dp)
                )
                
                Spacer(modifier = Modifier.height(8.dp))
                
                Text(
                    text = monster.name,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold
                )
                
                Text(
                    text = "Level $monsterLevel",
                    style = MaterialTheme.typography.bodyMedium,
                    color = StudyGreen
                )
                
                Spacer(modifier = Modifier.height(8.dp))
                
                Text(
                    text = "$monsterXp XP",
                    style = MaterialTheme.typography.bodyMedium
                )
                
                Spacer(modifier = Modifier.height(12.dp))
                
                // Evolution Progress
                Column(
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = "Evolution Progress",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    
                    Spacer(modifier = Modifier.height(4.dp))
                    
                    LinearProgressIndicator(
                        progress = { evolutionProgress },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(8.dp),
                        color = StudyGreen,
                        trackColor = MaterialTheme.colorScheme.surfaceVariant
                    )
                }
            } else {
                Text(
                    text = "No monster selected",
                    style = MaterialTheme.typography.bodyMedium,
                    color = Color.Gray
                )
            }
        }
    }
}
