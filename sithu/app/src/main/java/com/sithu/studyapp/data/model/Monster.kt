package com.sithu.studyapp.data.model

data class Monster(
    val id: String,
    val name: String,
    val evolutionStage: Int,
    val imageResource: Int,
    val xpRequired: Int,
    val description: String
)

object MonsterData {
    val monsters = listOf(
        Monster(
            id = "starter",
            name = "Study Sprite",
            evolutionStage = 0,
            imageResource = R.drawable.monster_starter,
            xpRequired = 0,
            description = "A curious little creature that loves to learn!"
        ),
        Monster(
            id = "mid_evo",
            name = "Knowledge Keeper",
            evolutionStage = 1,
            imageResource = R.drawable.monster_mid,
            xpRequired = 100,
            description = "Growing stronger with each study session!"
        ),
        Monster(
            id = "final_evo",
            name = "Wisdom Guardian",
            evolutionStage = 2,
            imageResource = R.drawable.monster_final,
            xpRequired = 500,
            description = "A powerful guardian of knowledge and wisdom!"
        )
    )
    
    fun getMonsterByStage(stage: Int): Monster? {
        return monsters.find { it.evolutionStage == stage }
    }
    
    fun getNextEvolution(currentStage: Int): Monster? {
        return monsters.find { it.evolutionStage == currentStage + 1 }
    }
}
