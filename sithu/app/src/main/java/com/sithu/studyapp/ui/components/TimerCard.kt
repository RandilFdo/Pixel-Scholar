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
import androidx.compose.ui.unit.sp
import com.sithu.studyapp.ui.theme.StudyGreen
import com.sithu.studyapp.ui.theme.StudyOrange

@Composable
fun TimerCard(
    isRunning: Boolean,
    elapsedMinutes: Int,
    currentSessionXp: Int,
    onStart: () -> Unit,
    onPause: () -> Unit,
    onStop: () -> Unit,
    onReset: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        shape = RoundedCornerShape(16.dp),
        elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
    ) {
        Column(
            modifier = Modifier.padding(24.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(
                text = "Study Timer",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            
            Spacer(modifier = Modifier.height(16.dp))
            
            // Timer Display
            Text(
                text = String.format("%02d:%02d", elapsedMinutes / 60, elapsedMinutes % 60),
                style = MaterialTheme.typography.headlineLarge,
                fontWeight = FontWeight.Bold,
                color = if (isRunning) StudyGreen else Color.Unspecified
            )
            
            Spacer(modifier = Modifier.height(8.dp))
            
            // XP Display
            Text(
                text = "XP: $currentSessionXp",
                style = MaterialTheme.typography.bodyLarge,
                color = StudyOrange
            )
            
            Spacer(modifier = Modifier.height(24.dp))
            
            // Control Buttons
            Row(
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                if (!isRunning) {
                    Button(
                        onClick = onStart,
                        colors = ButtonDefaults.buttonColors(containerColor = StudyGreen)
                    ) {
                        Text("Start")
                    }
                } else {
                    Button(
                        onClick = onPause,
                        colors = ButtonDefaults.buttonColors(containerColor = StudyOrange)
                    ) {
                        Text("Pause")
                    }
                }
                
                Button(
                    onClick = if (isRunning) onStop else onReset,
                    colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.error)
                ) {
                    Text(if (isRunning) "Stop" else "Reset")
                }
            }
        }
    }
}
