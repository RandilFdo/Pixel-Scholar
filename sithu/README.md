# Sithu - Study Monster Evolution App

A Kotlin Android app that helps students track their study sessions while evolving collectible monsters (like Pokémon) as they study more.

## Features

### Core Features
- **Study Timer & XP System**: Start/stop study timer, earn XP for every minute studied
- **Streaks**: Daily streak system with streak tracking and restoration
- **Monster System**: 3-stage monster evolution system with XP-based progression
- **Friends System**: Add friends with simple code system, view their progress
- **Data Storage**: Room database for local data persistence
- **Clean UI**: Material 3 design with pixel-style theming and dark/light mode support

### Screens
- **Dashboard**: Timer, XP progress, streak count, monster display
- **Monster Screen**: View current monster, evolution progress, stats
- **Friends Screen**: Add/remove friends, view their streaks and monsters
- **Shop Screen**: Purchase streak savers and cosmetic themes (basic setup)

## Technical Stack

- **Language**: Kotlin
- **Architecture**: MVVM (Model-View-ViewModel)
- **UI**: Jetpack Compose
- **Database**: Room
- **Dependency Injection**: Hilt
- **Navigation**: Navigation Compose
- **Billing**: Google Play Billing (basic setup)
- **Min SDK**: 24 (Android 7.0)

## Project Structure

```
app/src/main/java/com/sithu/studyapp/
├── data/
│   ├── converters/          # Room type converters
│   ├── dao/                 # Data Access Objects
│   ├── database/            # Room database setup
│   ├── model/               # Data models
│   └── repository/          # Repository implementations
├── di/                      # Hilt dependency injection modules
├── domain/                  # Business logic (timers, calculators)
├── ui/
│   ├── components/          # Reusable UI components
│   ├── screens/             # Screen composables
│   └── theme/               # Material 3 theming
├── viewmodel/               # ViewModels for each screen
└── MainActivity.kt          # Main activity with navigation
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sithu
   ```

2. **Open in Android Studio**
   - Open Android Studio
   - Select "Open an existing project"
   - Navigate to the `sithu` folder and select it

3. **Sync Project**
   - Android Studio will automatically sync the project
   - Wait for Gradle sync to complete

4. **Run the App**
   - Connect an Android device or start an emulator
   - Click the "Run" button or press Shift+F10

## Key Components

### Study Timer
- Tracks study sessions with start/pause/stop functionality
- Calculates XP based on study duration
- Bonus XP for longer study sessions (30+ minutes)

### XP & Leveling System
- 1 XP per minute of study
- 1.5x bonus for sessions 30+ minutes
- Level up every 100 XP
- Monster evolution at 100 XP (mid) and 500 XP (final)

### Streak System
- Daily streak tracking
- Automatic streak reset if day is missed
- Streak savers available in shop

### Monster Evolution
- 3 evolution stages: Starter → Mid → Final
- Visual progression with placeholder images
- Evolution progress tracking

### Friends System
- Simple friend code system
- View friends' streaks and monster progress
- Local simulation (no real networking)

## Future Extensions

The codebase is structured to easily add:
- Real-time friend synchronization
- More monster types and themes
- Advanced shop items
- Achievement system
- Study statistics and analytics
- Cloud backup and sync
- Push notifications for streak reminders

## Testing

Run unit tests:
```bash
./gradlew test
```

Run instrumented tests:
```bash
./gradlew connectedAndroidTest
```

## Dependencies

- **Jetpack Compose**: Modern UI toolkit
- **Room**: Local database
- **Hilt**: Dependency injection
- **Navigation Compose**: Screen navigation
- **Google Play Billing**: In-app purchases
- **Material 3**: Design system

## License

This project is for educational purposes. Feel free to use and modify as needed.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For questions or issues, please create an issue in the repository.
