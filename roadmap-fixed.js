// roadmap.js - Interactive Learning Roadmaps with Firebase Integration

// Wait for Firebase to be ready
document.addEventListener('firebase-ready', initializeRoadmap);

// Global variables
let db;
let auth;
let userProgress = {};
let currentUserId = null;

function initializeRoadmap() {
    // Get Firebase instances
    db = firebase.firestore();
    auth = firebase.auth();
    
    // Set up auth state observer
    auth.onAuthStateChanged((user) => {
        if (user) {
            // User is signed in
            currentUserId = user.uid;
            loadProgress();
        } else {
            // No user is signed in, use local storage
            currentUserId = null;
            userProgress = JSON.parse(localStorage.getItem('roadmapProgress')) || {};
            // Initialize the UI with local data
            if (window.initRoadmap) {
                initRoadmap();
            }
        }
    });
}

// Function to save progress to Firebase or localStorage
async function saveProgress() {
    if (!currentUserId) {
        // Not authenticated, save to localStorage
        localStorage.setItem('roadmapProgress', JSON.stringify(userProgress));
        return;
    }
    
    try {
        await db.collection('users').doc(currentUserId).set({
            roadmapProgress: userProgress,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        console.log('Progress saved to Firebase');
    } catch (error) {
        console.error('Error saving progress:', error);
        // Fallback to localStorage if Firebase fails
        localStorage.setItem('roadmapProgress', JSON.stringify(userProgress));
    }
}

// Function to load progress from Firebase or localStorage
async function loadProgress() {
    if (!currentUserId) {
        // Not authenticated, load from localStorage
        userProgress = JSON.parse(localStorage.getItem('roadmapProgress')) || {};
        if (window.initRoadmap) {
            initRoadmap();
        }
        return;
    }
    
    try {
        const doc = await db.collection('users').doc(currentUserId).get();
        if (doc.exists && doc.data().roadmapProgress) {
            userProgress = doc.data().roadmapProgress;
            console.log('Progress loaded from Firebase');
        } else {
            // No data in Firebase, try localStorage
            const localData = localStorage.getItem('roadmapProgress');
            userProgress = localData ? JSON.parse(localData) : {};
            // Save local data to Firebase for future use
            if (localData) {
                await saveProgress();
            }
        }
    } catch (error) {
        console.error('Error loading progress:', error);
        // Fallback to localStorage
        const localData = localStorage.getItem('roadmapProgress');
        userProgress = localData ? JSON.parse(localData) : {};
    }
    
    // Initialize or update the UI
    if (window.initRoadmap) {
        initRoadmap();
    } else {
        // If initRoadmap isn't defined yet, wait for it
        document.addEventListener('DOMContentLoaded', initRoadmap);
    }
}

// Roadmap data structure
const roadmapData = {
    'web-dev': {
        title: 'Web Development',
        description: 'Master frontend, backend, and full-stack development with this comprehensive roadmap.',
        icon: '🌐',
        milestones: [
            {
                title: 'HTML & CSS Fundamentals',
                description: 'Learn the building blocks of web development',
                tasks: [
                    'HTML5 semantic elements',
                    'CSS Grid and Flexbox',
                    'Responsive design principles',
                    'CSS variables and custom properties'
                ],
                resources: [
                    {
                        title: 'MDN Web Docs',
                        type: 'Documentation',
                        url: 'https://developer.mozilla.org/en-US/',
                        icon: '📚'
                    },
                    {
                        title: 'CSS-Tricks',
                        type: 'Tutorials',
                        url: 'https://css-tricks.com/',
                        icon: '🎨'
                    }
                ]
            },
            {
                title: 'JavaScript & DOM Manipulation',
                description: 'Master the language of the web',
                tasks: [
                    'ES6+ features',
                    'DOM manipulation',
                    'Asynchronous JavaScript',
                    'Error handling'
                ],
                resources: [
                    {
                        title: 'JavaScript.info',
                        type: 'Tutorial',
                        url: 'https://javascript.info/',
                        icon: '📖'
                    },
                    {
                        title: 'You Don\'t Know JS',
                        type: 'Book',
                        url: 'https://github.com/getify/You-Dont-Know-JS',
                        icon: '📘'
                    }
                ]
            },
            {
                title: 'Frontend Framework (React)',
                description: 'Build interactive user interfaces',
                tasks: [
                    'Components & Props',
                    'State & Lifecycle',
                    'Hooks',
                    'React Router'
                ],
                resources: [
                    {
                        title: 'React Documentation',
                        type: 'Documentation',
                        url: 'https://reactjs.org/',
                        icon: '⚛️'
                    },
                    {
                        title: 'React Tutorial',
                        type: 'Tutorial',
                        url: 'https://reactjs.org/tutorial/tutorial.html',
                        icon: '🎓'
                    }
                ]
            },
            {
                title: 'Backend Development',
                description: 'Build server-side applications',
                tasks: [
                    'Node.js & Express',
                    'RESTful APIs',
                    'Authentication',
                    'Database integration'
                ],
                resources: [
                    {
                        title: 'Node.js Docs',
                        type: 'Documentation',
                        url: 'https://nodejs.org/en/docs/',
                        icon: '📄'
                    },
                    {
                        title: 'Express Guide',
                        type: 'Guide',
                        url: 'https://expressjs.com/en/guide/routing.html',
                        icon: '📜'
                    }
                ]
            }
        ]
    },
    'data-science': {
        title: 'Data Science',
        description: 'Learn data analysis, machine learning, and artificial intelligence.',
        icon: '📊',
        milestones: [
            {
                title: 'Python for Data Science',
                description: 'Master Python for data analysis',
                tasks: [
                    'NumPy',
                    'Pandas',
                    'Matplotlib & Seaborn',
                    'Jupyter Notebooks'
                ],
                resources: []
            },
            {
                title: 'Machine Learning Fundamentals',
                description: 'Introduction to ML concepts',
                tasks: [
                    'Supervised Learning',
                    'Unsupervised Learning',
                    'Model Evaluation',
                    'Feature Engineering'
                ],
                resources: []
            }
        ]
    },
    'mobile-dev': {
        title: 'Mobile Development',
        description: 'Build cross-platform mobile applications.',
        icon: '📱',
        milestones: [
            {
                title: 'React Native Basics',
                description: 'Get started with cross-platform mobile development',
                tasks: [
                    'Components & Styling',
                    'Navigation',
                    'State Management',
                    'Native Modules'
                ],
                resources: []
            }
        ]
    },
    'cyber-sec': {
        title: 'Cybersecurity',
        description: 'Learn to secure systems and networks.',
        icon: '🔒',
        milestones: [
            {
                title: 'Networking Fundamentals',
                description: 'Understand how networks operate',
                tasks: [
                    'TCP/IP',
                    'DNS',
                    'HTTP/HTTPS',
                    'Firewalls'
                ],
                resources: []
            }
        ]
    }
};

// Initialize the roadmap functionality
function initRoadmap() {
    // User progress is now managed by the global userProgress variable
    // and loaded via the loadProgress() function
    
    // DOM Elements
    const trackCards = document.querySelectorAll('.track-card');
    const selectedTrackTitle = document.getElementById('selected-track');
    const trackDescription = document.getElementById('track-description');
    const roadmapTimeline = document.getElementById('roadmap-timeline');
    const resourceList = document.getElementById('resource-list');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    
    // Event Listeners
    trackCards.forEach(card => {
        card.addEventListener('click', () => {
            const trackId = card.dataset.track;
            loadTrack(trackId);
            
            // Update active state
            trackCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });
    
    // Load a specific track
    window.loadTrack = function(trackId) {
        const track = roadmapData[trackId];
        if (!track) return;
        
        // Update header
        selectedTrackTitle.textContent = track.title;
        trackDescription.textContent = track.description;
        
        // Render milestones
        renderMilestones(trackId, track.milestones);
        
        // Update progress
        updateProgress(trackId);
    }
    
    // Render milestones for a track
    function renderMilestones(trackId, milestones) {
        if (!milestones || milestones.length === 0) {
            roadmapTimeline.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <h3>No Milestones Available</h3>
                    <p>This track is still under development. Check back soon for updates!</p>
                </div>`;
            return;
        }
        
        let milestonesHTML = '';
        
        milestones.forEach((milestone, index) => {
            const milestoneId = `${trackId}-milestone-${index}`;
            const progress = userProgress[milestoneId] || { completed: 0, total: milestone.tasks.length };
            const status = getMilestoneStatus(progress);
            
            milestonesHTML += `
                <div class="milestone" data-milestone-id="${milestoneId}">
                    <div class="milestone-header">
                        <h3 class="milestone-title">${milestone.title}</h3>
                        <span class="milestone-status status-${status}">
                            ${formatStatus(status, progress)}
                        </span>
                    </div>
                    <p class="milestone-description">${milestone.description}</p>
                    <div class="milestone-content">
                        <ul class="task-list">
                            ${milestone.tasks.map((task, taskIndex) => {
                                const taskId = `${milestoneId}-task-${taskIndex}`;
                                const isCompleted = userProgress[taskId] || false;
                                return `
                                    <li class="task-item">
                                        <input type="checkbox" 
                                               id="${taskId}" 
                                               class="task-checkbox" 
                                               ${isCompleted ? 'checked' : ''}
                                               data-milestone-id="${milestoneId}">
                                        <label for="${taskId}" class="task-label ${isCompleted ? 'task-completed' : ''}">
                                            ${task}
                                        </label>
                                    </li>`;
                            }).join('')}
                        </ul>
                    </div>
                </div>`;
        });
        
        roadmapTimeline.innerHTML = milestonesHTML;
        
        // Add event listeners to checkboxes
        document.querySelectorAll('.task-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', handleTaskComplete);
        });
        
        // Add click handlers for milestone headers
        document.querySelectorAll('.milestone-header').forEach(header => {
            header.addEventListener('click', function() {
                const content = this.nextElementSibling.nextElementSibling;
                content.style.display = content.style.display === 'none' ? 'block' : 'none';
            });
        });
        
        // Show resources for the first milestone by default
        if (milestones.length > 0 && milestones[0].resources) {
            showResources(milestones[0].resources);
        }
    }
    
    // Handle task completion
    function handleTaskComplete(e) {
        const taskId = e.target.id;
        const isCompleted = e.target.checked;
        const milestoneId = e.target.dataset.milestoneId;
        
        // Update progress in memory
        userProgress[taskId] = isCompleted;
        
        // Update progress in UI
        updateProgress(milestoneId.split('-milestone-')[0]);
        
        // Update task label
        const label = e.target.nextElementSibling;
        if (isCompleted) {
            label.classList.add('task-completed');
        } else {
            label.classList.remove('task-completed');
        }
        
        // Save progress to localStorage
        saveProgress();
    }
    
    // Update progress bar and milestone statuses
    function updateProgress(trackId) {
        const track = roadmapData[trackId];
        if (!track) return;
        
        let totalTasks = 0;
        let completedTasks = 0;
        
        // Calculate progress
        track.milestones.forEach((milestone, index) => {
            const milestoneId = `${trackId}-milestone-${index}`;
            const milestoneTasks = milestone.tasks.length;
            let milestoneCompleted = 0;
            
            milestone.tasks.forEach((_, taskIndex) => {
                const taskId = `${milestoneId}-task-${taskIndex}`;
                if (userProgress[taskId]) {
                    completedTasks++;
                    milestoneCompleted++;
                }
                totalTasks++;
            });
            
            // Update milestone status
            const progress = { completed: milestoneCompleted, total: milestoneTasks };
            const status = getMilestoneStatus(progress);
            const statusElement = document.querySelector(`[data-milestone-id="${milestoneId}"] .milestone-status`);
            if (statusElement) {
                statusElement.className = `milestone-status status-${status}`;
                statusElement.textContent = formatStatus(status, progress);
            }
        });
        
        // Update progress bar
        const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
        progressBar.style.width = `${progressPercentage}%`;
        progressText.textContent = `${progressPercentage}% Complete`;
    }
    
    // Show resources for a milestone
    function showResources(resources) {
        if (!resources || resources.length === 0) {
            resourceList.innerHTML = '<p class="empty-resources">No resources available for this milestone.</p>';
            return;
        }
        
        resourceList.innerHTML = resources.map(resource => `
            <a href="${resource.url}" target="_blank" class="resource-item">
                <span class="resource-icon">${resource.icon}</span>
                <div class="resource-info">
                    <h4>${resource.title}</h4>
                    <div class="resource-meta">
                        <span>${resource.type}</span>
                    </div>
                </div>
            </a>
        `).join('');
    }
    
    // Helper function to get milestone status
    function getMilestoneStatus(progress) {
        if (progress.completed === 0) return 'not-started';
        if (progress.completed < progress.total) return 'in-progress';
        return 'completed';
    }
    
    // Helper function to format status text
    function formatStatus(status, progress) {
        switch(status) {
            case 'completed':
                return '✓ Completed';
            case 'in-progress':
                return `In Progress (${progress.completed}/${progress.total})`;
            default:
                return 'Not Started';
        }
    }
    
    // saveProgress() is now defined at the top level
    
    // Load the first track by default if none is selected
    if (trackCards.length > 0) {
        trackCards[0].click();
    }
}

// Debug: Check if elements exist
function checkElements() {
console.log('Checking roadmap elements...');
const elements = {
    roadmapContainer: document.querySelector('.roadmap-container'),
    trackGrid: document.querySelector('.track-grid'),
    roadmapDisplay: document.getElementById('roadmap-display'),
    trackCards: document.querySelectorAll('.track-card')
};
console.log('Elements:', elements);
return elements;
}

// Initialize when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
console.log('DOM fully loaded - Roadmap');

// Check if elements exist
const elements = checkElements();

// Check if Firebase is already initialized
if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
    console.log('Firebase already initialized');
    window.firebaseApp = firebase.app();
    initializeRoadmap();
} else {
    console.log('Waiting for Firebase initialization...');
    document.addEventListener('firebase-ready', function() {
        console.log('Firebase ready event received');
        initializeRoadmap();
    });
}

// Fallback initialization
setTimeout(() => {
    if (!window.roadmapInitialized) {
        console.log('Fallback: Initializing roadmap...');
        initializeRoadmap();

        // If still not initialized, try to manually create track cards
        if (!window.roadmapInitialized) {
            console.log('Creating track cards manually...');
            const trackGrid = document.querySelector('.track-grid');
            if (trackGrid) {
                const tracks = [
                    { id: 'web-dev', name: 'Web Development', icon: '🌐' },
                    { id: 'data-science', name: 'Data Science', icon: '📊' },
                    { id: 'mobile-dev', name: 'Mobile Development', icon: '📱' },
                    { id: 'cyber-sec', name: 'Cybersecurity', icon: '🔒' }
                ];
                        
                trackGrid.innerHTML = tracks.map(track => `
                    <div class="track-card" data-track="${track.id}">
                        <div class="track-icon">${track.icon}</div>
                        <h3>${track.name}</h3>
                    </div>
                `).join('');
                        
                // Re-initialize after creating cards
                initializeRoadmap();
            }
        }
    }
}, 2000);
});

// Add error handling for Firebase initialization
window.addEventListener('error', function(e) {
console.error('Error in roadmap-fixed.js:', e.message, e.filename, 'line:', e.lineno);
    console.error('Error in roadmap-fixed.js:', e.message, e.filename, 'line:', e.lineno);
});
