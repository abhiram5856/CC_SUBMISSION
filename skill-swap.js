// Skill Swap & Team Finder functionality
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the skill swap functionality
    initSkillSwap();
    
        // Check authentication state
    function checkAuthState() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        const authPrompt = document.getElementById('auth-prompt');
        const postForm = document.getElementById('post-skill-form');
        const postsContainer = document.getElementById('posts');
        const filtersSidebar = document.querySelector('.filters-sidebar');
        
        if (currentUser) {
            // User is logged in
            if (authPrompt) authPrompt.style.display = 'none';
            if (postForm) postForm.style.display = 'block';
            if (filtersSidebar) filtersSidebar.style.display = 'block';
            
            // Render posts for logged-in users
            if (postsContainer) {
                renderSkillSwapPosts();
            }
            
            // Update UI with user info
            updateAuthUI(currentUser);
        } else {
            // User is not logged in
            if (authPrompt) authPrompt.style.display = 'block';
            if (postForm) postForm.style.display = 'none';
            if (filtersSidebar) filtersSidebar.style.display = 'none';
            
            // Show sign-in message in posts container
            if (postsContainer) {
                postsContainer.innerHTML = `
                    <div class="no-posts" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                        <h3>Please sign in to view and create skill swap posts</h3>
                        <div style="margin-top: 1.5rem;">
                            <a href="auth.html#signin" class="btn solid primary" style="margin-right: 1rem;">Sign In</a>
                            <a href="auth.html#signup" class="btn outline">Create Account</a>
                        </div>
                    </div>
                `;
            }
        }
    }
    
    // Initial auth check
    checkAuthState();
    
    // Listen for auth state changes
    document.addEventListener('auth-state-changed', checkAuthState);
});

// Dummy data for skill swap posts
const dummySkillSwapPosts = [
    {
        id: 'ss1',
        title: 'Looking for React Developer',
        teach: ['UI/UX Design', 'Figma'],
        learn: ['React', 'Redux'],
        byName: 'Rahul Sharma',
        role: 'Designer',
        stream: 'Computer Science',
        createdAt: '2023-05-15T10:30:00Z',
        type: 'team'
    },
    {
        id: 'ss2',
        title: 'Can teach Python, want to learn Machine Learning',
        teach: ['Python', 'Django'],
        learn: ['Machine Learning', 'TensorFlow'],
        byName: 'Priya Patel',
        role: 'Backend Developer',
        stream: 'AI & ML',
        createdAt: '2023-05-16T14:45:00Z',
        type: 'swap'
    },
    {
        id: 'ss3',
        title: 'Mobile App Development Team',
        teach: ['Flutter', 'Firebase'],
        learn: ['UI/UX Design', 'Figma'],
        byName: 'Arjun Reddy',
        role: 'Mobile Developer',
        stream: 'Computer Science',
        createdAt: '2023-05-17T09:15:00Z',
        type: 'team'
    },
    {
        id: 'ss4',
        title: 'Data Science Project Collaboration',
        teach: ['Python', 'Pandas', 'Data Visualization'],
        learn: ['Deep Learning', 'NLP'],
        byName: 'Ananya Gupta',
        role: 'Data Analyst',
        stream: 'Data Science',
        createdAt: '2023-05-18T11:20:00Z',
        type: 'team'
    },
    {
        id: 'ss5',
        title: 'Web Development Skills Exchange',
        teach: ['JavaScript', 'Node.js', 'Express'],
        learn: ['React', 'Next.js'],
        byName: 'Vikram Singh',
        role: 'Full Stack Developer',
        stream: 'Information Technology',
        createdAt: '2023-05-19T16:30:00Z',
        type: 'swap'
    }
];

// Initialize skill swap functionality
function initSkillSwap() {
    // Set up event listeners
    setupEventListeners();
    
    // Set up filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            // Filter posts
            renderSkillSwapPosts(button.dataset.filter);
        });
    });
    
    // Set up sort dropdown
    const sortSelect = document.getElementById('sort-by');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const currentFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
            renderSkillSwapPosts(currentFilter);
        });
    }
    
    // Set up skill search
    const skillSearch = document.getElementById('skill-search');
    if (skillSearch) {
        skillSearch.addEventListener('input', () => {
            const currentFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
            renderSkillSwapPosts(currentFilter);
        });
    }
    
    // Set up skill checkboxes
    const skillCheckboxes = document.querySelectorAll('.skill-filters input[type="checkbox"]');
    skillCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const currentFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
            renderSkillSwapPosts(currentFilter);
        });
    });
    
    renderSkillSwapPosts();
}

// Render skill swap posts
function renderSkillSwapPosts(filterType = 'all') {
    const postsContainer = document.getElementById('posts');
    if (!postsContainer) return;

    // Check if user is authenticated
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!currentUser) {
        postsContainer.innerHTML = `
            <div class="no-posts" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                <h3>Please sign in to view and create skill swap posts</h3>
                <div style="margin-top: 1.5rem;">
                    <a href="auth.html#signin" class="btn solid primary" style="margin-right: 1rem;">Sign In</a>
                    <a href="auth.html#signup" class="btn outline">Create Account</a>
                </div>
            </div>
        `;
        return;
    }

    // Filter posts based on type
    const filteredPosts = filterType === 'all' 
        ? dummySkillSwapPosts 
        : dummySkillSwapPosts.filter(post => post.type === filterType);

    // Get search term
    const searchTerm = document.getElementById('skill-search')?.value.toLowerCase() || '';
    
    // Get selected skills
    const selectedSkills = Array.from(document.querySelectorAll('.skill-filters input[type="checkbox"]:checked'))
        .map(checkbox => checkbox.value);

    // Apply search and skill filters
    let finalPosts = filteredPosts.filter(post => {
        // Search in title, teaching skills, and learning skills
        const searchContent = (post.title + ' ' + post.teach.join(' ') + ' ' + post.learn.join(' ')).toLowerCase();
        const matchesSearch = searchTerm === '' || searchContent.includes(searchTerm);
        
        // Check if post has any of the selected skills
        const postSkills = [...post.teach, ...post.learn].map(skill => skill.toLowerCase());
        const matchesSkills = selectedSkills.length === 0 || 
            selectedSkills.some(skill => postSkills.includes(skill.toLowerCase()));
        
        return matchesSearch && matchesSkills;
    });

    // Sort posts
    const sortBy = document.getElementById('sort-by')?.value || 'newest';
    finalPosts.sort((a, b) => {
        if (sortBy === 'newest') {
            return new Date(b.createdAt) - new Date(a.createdAt);
        } else {
            return new Date(a.createdAt) - new Date(b.createdAt);
        }
    });

    // Clear existing posts
    postsContainer.innerHTML = '';

    // Render posts
    if (finalPosts.length === 0) {
        postsContainer.innerHTML = `
            <div class="no-posts" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                <h3>No posts found matching your criteria</h3>
                <p>Try adjusting your filters or create a new post</p>
            </div>
        `;
    } else {
        finalPosts.forEach(post => {
            const postElement = createPostElement(post);
            if (postElement) {
                postsContainer.appendChild(postElement);
            }
        });
    }
}

// Create a post element
function createPostElement(post) {
    const postElement = document.createElement('div');
    postElement.className = 'skill-post';
    postElement.dataset.type = post.type;
    postElement.dataset.id = post.id;
    
    // Format the date
    const postDate = new Date(post.createdAt);
    const now = new Date();
    const diffTime = Math.abs(now - postDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    let formattedDate;
    if (diffDays === 0) {
        formattedDate = 'Today';
    } else if (diffDays === 1) {
        formattedDate = 'Yesterday';
    } else if (diffDays < 7) {
        formattedDate = `${diffDays} days ago`;
    } else {
        formattedDate = postDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    postElement.innerHTML = `
        <div class="post-header">
            <span class="post-type ${post.type}">${post.type === 'team' ? '👥 Team' : '🔄 Skill Swap'}</span>
            <span class="post-date">${formattedDate}</span>
        </div>
        <h3>${post.title}</h3>
        <div class="post-details">
            <div class="skill-group">
                <span class="skill-label">Can teach:</span>
                <div class="skill-tags">
                    ${post.teach.map(skill => `<span class="skill-tag teach">${skill}</span>`).join('')}
                </div>
            </div>
            <div class="skill-group">
                <span class="skill-label">Wants to learn:</span>
                <div class="skill-tags">
                    ${post.learn.map(skill => `<span class="skill-tag learn">${skill}</span>`).join('')}
                </div>
            </div>
        </div>
        <div class="post-footer">
            <div class="post-author">
                <span class="author-avatar">${post.byName.charAt(0)}</span>
                <div class="author-info">
                    <span class="author-name">${post.byName}</span>
                    <span class="author-meta">${post.role} • ${post.stream}</span>
                </div>
            </div>
            <button class="btn outline connect-btn" data-post-id="${post.id}">
                ${post.type === 'team' ? 'Join Team' : 'Connect'}
            </button>
        </div>
    `;

    return postElement;
}

// Handle connect button click
function handleConnectClick(postId) {
    const post = dummySkillSwapPosts.find(p => p.id === postId);
    if (!post) return;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // In a real app, you would send a connection request to the backend
    console.log(`${currentUser.name || 'User'} wants to connect with ${post.byName} for ${post.title}`);
    
    showSuccessNotification(`Connection request sent to ${post.byName}!`);
}

// Set up event listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const filterType = e.target.dataset.filter;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderSkillSwapPosts(filterType);
        });
    });

    // Post form submission
    const postForm = document.getElementById('post-skill-form');
    if (postForm) {
        postForm.addEventListener('submit', handlePostSubmit);
    }

    // Sort select
    const sortSelect = document.getElementById('sort-by');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const currentFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
            renderSkillSwapPosts(currentFilter);
        });
    }

    // Connect buttons
    document.addEventListener('click', (e) => {
        if (e.target.closest('.connect-btn')) {
            const postId = e.target.closest('.connect-btn').dataset.postId;
            handleConnectClick(postId);
        }
    });
}

// Show authentication modal
function showAuthModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>Sign In Required</h3>
                <button class="close-btn" onclick="this.closest('.modal-overlay').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <p>You need to be signed in to perform this action.</p>
                <div class="auth-buttons" style="display: flex; gap: 1rem; margin-top: 1.5rem; justify-content: center;">
                    <a href="auth.html#signin" class="btn solid primary">Sign In</a>
                    <a href="auth.html#signup" class="btn outline">Create Account</a>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Show error notification
function showError(message) {
    const notification = document.createElement('div');
    notification.className = 'notification error';
    notification.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Show success notification
function showSuccessNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification success';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Update UI based on authentication
function updateAuthUI(user) {
    if (!user) return;
    
    // Update profile avatar
    const navAvatar = document.getElementById('nav-avatar');
    if (navAvatar) {
        navAvatar.style.display = 'flex';
        const name = user.name || user.email || 'User';
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        const avatarInitials = navAvatar.querySelector('#avatar-initials') || navAvatar;
        avatarInitials.textContent = initials;
    }
    
    // Show/hide auth buttons
    const authButtons = document.querySelectorAll('.auth-buttons');
    authButtons.forEach(btn => {
        if (btn) btn.style.display = 'none';
    });
    
    // Show profile dropdown
    const profileDropdown = document.querySelector('.profile-dropdown');
    
    if (profileDropdown) profileDropdown.style.display = 'block';
    
    // Update mobile menu
    const mobileAuth = document.getElementById('mobile-auth');
    const mobileLogout = document.getElementById('mobile-logout');
    
    if (mobileAuth) mobileAuth.style.display = 'none';
    if (mobileLogout) mobileLogout.style.display = 'block';
    
}

// Logout function
function logout() {
    // In a real app, you would sign out from Firebase here
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html#signin';
}

// Make functions available globally
window.handleConnectClick = handleConnectClick;
