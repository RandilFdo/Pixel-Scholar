// Authentication functionality for landing page - Recreated from main app
class AuthManager {
    constructor() {
        this.showAuthModal = false;
        this.authMode = 'login';
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.bindEvents());
            return;
        }

        console.log('Binding events...');

        // Bind form submission
        const authForm = document.getElementById('authForm');
        if (authForm) {
            console.log('Form found, binding submit event');
            authForm.addEventListener('submit', (e) => {
                console.log('Form submitted!');
                e.preventDefault();
                this.handleSubmit();
            });
        } else {
            console.error('Auth form not found!');
        }

        // Also bind submit button click as backup
        const submitBtn = document.getElementById('submitBtn');
        if (submitBtn) {
            console.log('Submit button found, binding click event');
            submitBtn.addEventListener('click', (e) => {
                console.log('Submit button clicked!');
            e.preventDefault();
            this.handleSubmit();
        });
        } else {
            console.error('Submit button not found!');
        }

        // Bind close button
        const closeBtn = document.getElementById('closeAuthModal');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
            this.hideModal();
        });
        }

        // Bind switch mode
        const switchBtn = document.getElementById('switchMode');
        if (switchBtn) {
            switchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.switchMode();
        });
        }

        // Bind modal background click to close
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
            if (e.target.id === 'authModal') {
                this.hideModal();
            }
        });
        }
    }

    showModal(mode = 'login') {
        this.authMode = mode;
        this.updateModalContent();
        document.getElementById('authModal').style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    hideModal() {
        document.getElementById('authModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        this.clearForm();
    }

    switchMode() {
        this.authMode = this.authMode === 'login' ? 'signup' : 'login';
        this.updateModalContent();
    }

    updateModalContent() {
        const title = document.getElementById('authModalTitle');
        const submitBtn = document.getElementById('submitBtn');
        const switchText = document.getElementById('switchModeText');
        const switchLink = document.getElementById('switchMode');
        const confirmPasswordField = document.getElementById('confirmPasswordField');

        if (this.authMode === 'signup') {
            title.textContent = 'JOIN PIXEL SCHOLAR';
            submitBtn.textContent = 'CREATE ACCOUNT';
            switchText.innerHTML = 'Already have an account? <a href="#" id="switchMode">Log in</a>';
            confirmPasswordField.style.display = 'block';
        } else {
            title.textContent = 'WELCOME BACK';
            submitBtn.textContent = 'LOG IN';
            switchText.innerHTML = "Don't have an account? <a href=\"#\" id=\"switchMode\">Sign up</a>";
            confirmPasswordField.style.display = 'none';
        }

        // Re-bind switch mode event
        document.getElementById('switchMode').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchMode();
        });
    }

    async handleSubmit() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const errorDiv = document.getElementById('errorMessage');
        const submitBtn = document.getElementById('submitBtn');

        console.log('Form submitted with mode:', this.authMode);
        console.log('Email:', email);

        // Clear previous errors
        errorDiv.style.display = 'none';
        submitBtn.disabled = true;
        submitBtn.textContent = 'LOADING...';

        try {
            // Validate inputs
            if (this.authMode === 'signup') {
                if (password !== confirmPassword) {
                    throw new Error('Passwords do not match');
                }
                if (password.length < 6) {
                    throw new Error('Password must be at least 6 characters');
                }
            }

            // Check if Firebase is loaded
            if (!window.firebaseAuth) {
                console.error('Firebase not loaded!');
                throw new Error('Firebase not loaded. Please refresh the page.');
            }
            
            console.log('Firebase loaded successfully');

            if (this.authMode === 'signup') {
                // Create user account with Firebase
                const userCredential = await window.createUserWithEmailAndPassword(
                    window.firebaseAuth, 
                    email, 
                    password
                );
                const user = userCredential.user;

                // Create complete user profile in Firestore with all app data
                await window.setDoc(window.doc(window.firebaseDb, 'users', user.uid), {
                    email: user.email,
                    username: user.email.split('@')[0], // Use email prefix as username
                    xp: 0,
                    coins: 0,
                    streak: 0,
                    lastLogin: new Date().toISOString(),
                    tasks: [],
                    exams: [],
                    notes: [],
                    selectedBackground: 'default',
                    customBackgrounds: [],
                    showSettings: false,
                    theme: 'light',
                    monsters: [],
                    currentMonster: 'chicken-1',
                    createdAt: new Date()
                });

                console.log('Account created successfully!');
                this.showNotification('Account created successfully! Welcome to Pixel Scholar!', 'success');
            } else {
                // Sign in existing user
                const userCredential = await window.signInWithEmailAndPassword(
                    window.firebaseAuth, 
                    email, 
                    password
                );
                const user = userCredential.user;

                // Load user data from Firestore
                const userDoc = await window.getDoc(window.doc(window.firebaseDb, 'users', user.uid));
                if (userDoc.exists()) {
                    const userData = userDoc.data();
                    console.log('User data loaded:', userData);
                    // Update last login
                    await window.setDoc(window.doc(window.firebaseDb, 'users', user.uid), {
                        ...userData,
                        lastLogin: new Date().toISOString()
                    }, { merge: true });
                } else {
                    console.log('No user data found, creating default profile...');
                    // Create default profile if none exists
                    await window.setDoc(window.doc(window.firebaseDb, 'users', user.uid), {
                        email: user.email,
                        username: user.email.split('@')[0],
                        xp: 0,
                        coins: 0,
                        streak: 0,
                        lastLogin: new Date().toISOString(),
                        tasks: [],
                        exams: [],
                        notes: [],
                        selectedBackground: 'default',
                        customBackgrounds: [],
                        showSettings: false,
                        theme: 'light',
                        monsters: [],
                        currentMonster: 'chicken-1',
                        createdAt: new Date()
                    });
                }

                console.log('Login successful!');
                this.showNotification('Welcome back to Pixel Scholar!', 'success');
            }

            // Redirect to main app with auth mode parameter
            setTimeout(() => {
                const authMode = this.authMode;
                console.log('Redirecting to main app with auth mode:', authMode);
                
                // Redirect to live web app (update this to your actual URL)
                const redirectUrl = `https://pixelscholar.netlify.app/?auth=${authMode}`;
                console.log('Redirect URL:', redirectUrl);
                
                // Try multiple redirect methods
                try {
                    window.location.href = redirectUrl;
                } catch (error) {
                    console.error('Redirect failed:', error);
                    window.location.replace(redirectUrl);
                }
            }, 1000);

        } catch (error) {
            console.error('Auth error:', error);
            let errorMessage = 'An error occurred. Please try again.';
            
            // Handle Firebase auth errors
            switch (error.code) {
                case 'auth/email-already-in-use':
                    errorMessage = 'This email is already registered. Try logging in instead.';
                    break;
                case 'auth/weak-password':
                    errorMessage = 'Password is too weak. Please choose a stronger password.';
                    break;
                case 'auth/invalid-email':
                    errorMessage = 'Please enter a valid email address.';
                    break;
                case 'auth/user-not-found':
                    errorMessage = 'No account found with this email. Please sign up first.';
                    break;
                case 'auth/wrong-password':
                    errorMessage = 'Incorrect password. Please try again.';
                    break;
                case 'auth/too-many-requests':
                    errorMessage = 'Too many failed attempts. Please try again later.';
                    break;
                case 'auth/network-request-failed':
                    errorMessage = 'Network error. Please check your connection.';
                    break;
                default:
                    errorMessage = error.message || 'An error occurred. Please try again.';
            }
            
            errorDiv.textContent = errorMessage;
            errorDiv.style.display = 'block';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = this.authMode === 'signup' ? 'CREATE ACCOUNT' : 'LOG IN';
        }
    }

    clearForm() {
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
        document.getElementById('confirmPassword').value = '';
        document.getElementById('errorMessage').style.display = 'none';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
                <span class="notification-message">${message}</span>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 16px 24px;
            border: 2px solid #000;
            border-radius: 8px;
            box-shadow: 4px 4px 0px #000;
            font-family: 'Press Start 2P', cursive;
            font-size: 10px;
            z-index: 10001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// Override the startApp function to use the modal
function startApp(action) {
    authManager.showModal(action);
}

// Make startApp available globally
window.startApp = startApp;
