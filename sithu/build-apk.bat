@echo off
echo Building Sithu APK...

REM Set Android SDK path
set ANDROID_HOME=C:\Users\%USERNAME%\AppData\Local\Android\Sdk
set PATH=%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools;%ANDROID_HOME%\tools\bin;%ANDROID_HOME%\cmdline-tools\latest\bin

REM Try to find Gradle wrapper in Android Studio
set GRADLE_WRAPPER=""
if exist "C:\Program Files\Android\Android Studio\gradle\gradle-8.0\bin\gradle.bat" (
    set GRADLE_WRAPPER="C:\Program Files\Android\Android Studio\gradle\gradle-8.0\bin\gradle.bat"
) else if exist "C:\Program Files\Android\Android Studio\gradle\gradle-7.6\bin\gradle.bat" (
    set GRADLE_WRAPPER="C:\Program Files\Android\Android Studio\gradle\gradle-7.6\bin\gradle.bat"
) else (
    echo Gradle wrapper not found in Android Studio
    echo Please install Android Studio or set up Gradle manually
    pause
    exit /b 1
)

echo Using Gradle: %GRADLE_WRAPPER%

REM Build the APK
%GRADLE_WRAPPER% assembleDebug

if %ERRORLEVEL% == 0 (
    echo.
    echo APK built successfully!
    echo APK location: app\build\outputs\apk\debug\app-debug.apk
) else (
    echo.
    echo Build failed with error code: %ERRORLEVEL%
)

pause
