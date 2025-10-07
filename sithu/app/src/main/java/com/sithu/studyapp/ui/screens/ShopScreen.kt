package com.sithu.studyapp.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.sithu.studyapp.ui.theme.StudyGreen
import com.sithu.studyapp.ui.theme.StudyOrange
import com.sithu.studyapp.viewmodel.ShopViewModel
import com.sithu.studyapp.viewmodel.ShopItem
import com.sithu.studyapp.viewmodel.ShopItemType

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ShopScreen(
    viewModel: ShopViewModel = hiltViewModel()
) {
    val uiState by viewModel.uiState.collectAsState()
    
    val shopItems = listOf(
        ShopItem(
            id = "streak_saver",
            name = "Streak Saver",
            description = "Restore a broken streak",
            price = 100,
            type = ShopItemType.STREAK_SAVER
        ),
        ShopItem(
            id = "monster_theme_fire",
            name = "Fire Monster Theme",
            description = "Give your monster a fiery look",
            price = 200,
            type = ShopItemType.MONSTER_THEME
        ),
        ShopItem(
            id = "monster_theme_ice",
            name = "Ice Monster Theme",
            description = "Give your monster a cool look",
            price = 200,
            type = ShopItemType.MONSTER_THEME
        ),
        ShopItem(
            id = "background_space",
            name = "Space Background",
            description = "Study in the stars",
            price = 150,
            type = ShopItemType.BACKGROUND_THEME
        ),
        ShopItem(
            id = "background_forest",
            name = "Forest Background",
            description = "Study in nature",
            price = 150,
            type = ShopItemType.BACKGROUND_THEME
        )
    )
    
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
    ) {
        // Coins Display
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.primaryContainer
            )
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        text = "Your Coins",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = "Earn coins by studying!",
                        style = MaterialTheme.typography.bodySmall,
                        color = Color.Gray
                    )
                }
                
                Text(
                    text = "${uiState.userData?.coins ?: 0}",
                    style = MaterialTheme.typography.headlineMedium,
                    fontWeight = FontWeight.Bold,
                    color = StudyOrange
                )
            }
        }
        
        Spacer(modifier = Modifier.height(16.dp))
        
        // Shop Items
        Text(
            text = "Shop",
            style = MaterialTheme.typography.titleLarge,
            fontWeight = FontWeight.Bold
        )
        
        Spacer(modifier = Modifier.height(8.dp))
        
        LazyColumn(
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            items(shopItems) { item ->
                ShopItemCard(
                    item = item,
                    userCoins = uiState.userData?.coins ?: 0,
                    onPurchase = { viewModel.purchaseStreakSaver() }
                )
            }
        }
    }
}

@Composable
fun ShopItemCard(
    item: ShopItem,
    userCoins: Int,
    onPurchase: () -> Unit
) {
    val canAfford = userCoins >= item.price
    
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(12.dp),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
        colors = CardDefaults.cardColors(
            containerColor = if (canAfford) 
                MaterialTheme.colorScheme.surface 
            else 
                MaterialTheme.colorScheme.surfaceVariant
        )
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier.weight(1f)
            ) {
                Text(
                    text = item.name,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold
                )
                
                Text(
                    text = item.description,
                    style = MaterialTheme.typography.bodyMedium,
                    color = Color.Gray
                )
                
                Spacer(modifier = Modifier.height(4.dp))
                
                Text(
                    text = when (item.type) {
                        ShopItemType.STREAK_SAVER -> "Utility"
                        ShopItemType.MONSTER_THEME -> "Monster Customization"
                        ShopItemType.BACKGROUND_THEME -> "Background"
                    },
                    style = MaterialTheme.typography.bodySmall,
                    color = when (item.type) {
                        ShopItemType.STREAK_SAVER -> StudyGreen
                        ShopItemType.MONSTER_THEME -> StudyOrange
                        ShopItemType.BACKGROUND_THEME -> MaterialTheme.colorScheme.primary
                    }
                )
            }
            
            Column(
                horizontalAlignment = Alignment.End
            ) {
                Text(
                    text = "${item.price} coins",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = if (canAfford) StudyOrange else Color.Gray
                )
                
                Spacer(modifier = Modifier.height(4.dp))
                
                Button(
                    onClick = onPurchase,
                    enabled = canAfford && item.type == ShopItemType.STREAK_SAVER,
                    colors = ButtonDefaults.buttonColors(
                        containerColor = if (canAfford) StudyGreen else Color.Gray
                    )
                ) {
                    Text(
                        if (canAfford) "Buy" else "Not enough coins",
                        style = MaterialTheme.typography.bodySmall
                    )
                }
            }
        }
    }
}
