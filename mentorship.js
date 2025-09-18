// mentorship.js - Mentorship Hub with Indian (Telugu) Professionals

// Dummy data for mentors and mentees with Indian (Telugu) names
const mentorsData = [
    {
        id: 'm1',
        name: 'Dr. Priya Reddy',
        role: 'Senior Software Engineer',
        company: 'TechMahindra',
        experience: '8 years',
        category: 'Technology',
        skills: ['Java', 'Spring Boot', 'Microservices', 'AWS'],
        bio: 'Passionate about mentoring new developers and helping them navigate their tech careers. Specialized in backend development and cloud solutions.',
        availability: 'Mon, Wed, Fri',
        image: '👩‍💻',
        rating: 4.9,
        students: 42,
        location: 'Hyderabad',
        contact: '+91 9876543210',
        email: 'priya.reddy@example.com'
    },
    {
        id: 'm2',
        name: 'Suresh Kumar',
        role: 'Product Manager',
        company: 'Infosys',
        experience: '10 years',
        category: 'Product Management',
        skills: ['Agile', 'Product Strategy', 'User Research', 'Roadmapping'],
        bio: 'Experienced product leader with a track record of successful product launches. Love helping aspiring PMs break into the field.',
        availability: 'Tue, Thu',
        image: '👨‍💼',
        rating: 4.8,
        students: 35,
        location: 'Bangalore',
        contact: '+91 9876543211',
        email: 'suresh.kumar@example.com'
    },
    {
        id: 'm3',
        name: 'Ananya Sharma',
        role: 'UX/UI Designer',
        company: 'Adobe',
        experience: '6 years',
        category: 'Design',
        skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
        bio: 'Senior designer passionate about creating intuitive user experiences. Enjoy mentoring designers at the start of their journey.',
        availability: 'Mon, Wed, Fri',
        image: '👩‍🎨',
        rating: 4.9,
        students: 28,
        location: 'Pune',
        contact: '+91 9876543212',
        email: 'ananya.sharma@example.com'
    },
    {
        id: 'm4',
        name: 'Rahul Naidu',
        role: 'Data Scientist',
        company: 'Microsoft',
        experience: '7 years',
        category: 'Data Science',
        skills: ['Python', 'Machine Learning', 'Deep Learning', 'NLP'],
        bio: 'Data science professional with experience in building ML models. Enthusiastic about teaching data science concepts to beginners.',
        availability: 'Weekends',
        image: '👨‍🔬',
        rating: 4.7,
        students: 31,
        location: 'Hyderabad',
        contact: '+91 9876543213',
        email: 'rahul.naidu@example.com'
    },
    {
        id: 'm5',
        name: 'Divya Varma',
        role: 'Cybersecurity Expert',
        company: 'Wipro',
        experience: '9 years',
        category: 'Cybersecurity',
        skills: ['Ethical Hacking', 'Network Security', 'Penetration Testing', 'Security Audits'],
        bio: 'Cybersecurity professional with extensive experience in securing enterprise systems. Passionate about creating awareness in cybersecurity.',
        availability: 'Tue, Thu, Sat',
        image: '👩‍💻',
        rating: 4.9,
        students: 27,
        location: 'Chennai',
        contact: '+91 9876543214',
        email: 'divya.varma@example.com'
    }
];

const menteesData = [
    {
        id: 's1',
        name: 'Karthik Reddy',
        education: 'B.Tech CSE, 3rd Year',
        university: 'IIT Hyderabad',
        skills: ['Python', 'Data Structures', 'Algorithms'],
        goals: 'Looking for guidance in competitive programming and interview preparation',
        image: '👨‍🎓',
        location: 'Hyderabad'
    },
    {
        id: 's2',
        name: 'Sneha Gupta',
        education: 'B.Tech ECE, 2nd Year',
        university: 'NIT Warangal',
        skills: ['C++', 'Embedded Systems', 'IoT'],
        goals: 'Interested in embedded systems and IoT projects',
        image: '👩‍🎓',
        location: 'Warangal'
    },
    {
        id: 's3',
        name: 'Arjun Rao',
        education: 'B.Tech CSE, 4th Year',
        university: 'IIIT Hyderabad',
        skills: ['Java', 'Android Development', 'Firebase'],
        goals: 'Looking for mentorship in mobile app development',
        image: '👨‍💻',
        location: 'Hyderabad'
    }
];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeMentorship();
    initializeNotifications();
    renderMentors();
    renderMentees();
});

// Initialize mentorship hub
function initializeMentorship() {
    setupNavigation();
    setupFilters();
    setupRoleTabs();
    renderMentors();
    renderMentees();
}

// Render mentors list
function renderMentors() {
    const container = document.querySelector('.mentors-grid');
    if (!container) return;
    
    container.innerHTML = mentorsData.map(mentor => `
        <div class="mentor-card" data-category="${mentor.category}">
            <div class="mentor-header">
                <div class="mentor-avatar">${mentor.image}</div>
                <div class="mentor-info">
                    <h3>${mentor.name}</h3>
                    <p class="mentor-title">${mentor.role} at ${mentor.company}</p>
                    <div class="mentor-rating">
                        ${'★'.repeat(Math.floor(mentor.rating))}${'☆'.repeat(5-Math.floor(mentor.rating))}
                        <span>(${mentor.rating})</span>
                    </div>
                </div>
            </div>
            <div class="mentor-details">
                <p class="mentor-bio">${mentor.bio}</p>
                <div class="mentor-skills">
                    ${mentor.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
                <div class="mentor-meta">
                    <span>📍 ${mentor.location}</span>
                    <span>👥 ${mentor.students} students</span>
                    <span>⏰ ${mentor.availability}</span>
                </div>
            </div>
            <div class="mentor-actions">
                <button class="btn solid" onclick="openContactForm('${mentor.name}', '${mentor.role} at ${mentor.company}')">
                    Connect Now
                </button>
                <div class="mentor-contact">
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <span>${mentor.contact || 'Contact available after connection'}</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>${mentor.email || 'Email available after connection'}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Render mentees list
function renderMentees() {
    const container = document.querySelector('.mentees-list');
    if (!container) return;
    
    container.innerHTML = menteesData.map(mentee => `
        <div class="mentee-card">
            <div class="mentee-avatar">${mentee.image}</div>
            <div class="mentee-info">
                <h4>${mentee.name}</h4>
                <p class="mentee-education">${mentee.education}, ${mentee.university}</p>
                <p class="mentee-goals">${mentee.goals}</p>
                <div class="mentee-skills">
                    ${mentee.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
                <div class="mentee-location">📍 ${mentee.location}</div>
            </div>
            <button class="btn outline" onclick="connectWith('${mentee.name}', 'mentee')">
                Connect
            </button>
        </div>
    `).join('');
}

// Setup navigation between sections
function setupNavigation() {
    const navTabs = document.querySelectorAll('.nav-tab');
    const sections = document.querySelectorAll('.content-section');
    
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetSection = tab.dataset.section;
            
            // Update active tab
            navTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update active section
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(targetSection)?.classList.add('active');
        });
    });
}

// Setup role tabs (Mentors/Mentees)
function setupRoleTabs() {
    const roleTabs = document.querySelectorAll('.role-tab');
    const mentorsSection = document.getElementById('mentors-section');
    const menteesSection = document.getElementById('mentees-section');
    
    roleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const role = tab.dataset.role;
            
            // Update active role tab
            roleTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show/hide appropriate sections
            if (role === 'mentors') {
                mentorsSection.style.display = 'block';
                menteesSection.style.display = 'none';
            } else {
                mentorsSection.style.display = 'none';
                menteesSection.style.display = 'block';
            }
        });
    });
}

// Show mentor form
function showMentorForm() {
    // Set active tab to mentors
    const mentorTab = document.querySelector('.role-tab[data-role="mentors"]');
    if (mentorTab) mentorTab.click();
    
    // Scroll to search/filter section
    const filterSection = document.querySelector('.section-header');
    if (filterSection) {
        filterSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Show success message
    showSuccessNotification('Browse our mentors and connect with someone who can help you grow!');
}

// Show mentee form
function showMenteeForm() {
    // Set active tab to mentees
    const menteeTab = document.querySelector('.role-tab[data-role="mentees"]');
    if (menteeTab) menteeTab.click();
    
    // Scroll to mentee section
    const menteeSection = document.getElementById('mentees-section');
    if (menteeSection) {
        menteeSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Show success message
    showSuccessNotification('Thank you for your interest in becoming a mentor!');
}

// Open contact form for mentor connection
function openContactForm(mentorName, mentorTitle) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>Connect with ${mentorName}</h3>
                <button class="close-btn" onclick="this.closest('.modal-overlay').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Fill out the form below to connect with ${mentorName}, ${mentorTitle}.</p>
                <form id="contact-mentor-form" onsubmit="submitContactForm(event, '${mentorName}')">
                    <div class="form-group">
                        <label for="full-name">Full Name</label>
                        <input type="text" id="full-name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone Number</label>
                        <input type="tel" id="phone" required>
                    </div>
                    <div class="form-group">
                        <label for="message">Why do you want to connect?</label>
                        <textarea id="message" rows="4" required></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn solid">Send Connection Request</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Submit contact form
function submitContactForm(event, mentorName) {
    event.preventDefault();
    // Here you would typically send the form data to your backend
    const form = event.target;
    const formData = {
        name: form.querySelector('#full-name').value,
        email: form.querySelector('#email').value,
        phone: form.querySelector('#phone').value,
        message: form.querySelector('#message').value,
        mentor: mentorName,
        timestamp: new Date().toISOString()
    };
    
    // For demo purposes, we'll just show a success message
    const modal = document.querySelector('.modal-overlay');
    if (modal) modal.remove();
    
    showSuccessNotification(`Your connection request to ${mentorName} has been sent!`);
    
    // In a real app, you would send the data to your server here
    console.log('Form submitted:', formData);
}

// Setup filters
function setupFilters() {
    const categoryFilter = document.getElementById('category-filter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', () => {
            const category = categoryFilter.value;
            const personCards = document.querySelectorAll('.person-card');
            
            personCards.forEach(card => {
                if (!category || card.dataset.category === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Connect with mentor/student
function connectWith(name, role) {
    alert(`Connection request sent to ${name} (${role})!`);
}

// Simple message functionality for simplified interface
function sendSimpleMessage() {
    const input = document.getElementById('simple-chat-input');
    if (!input || !input.value.trim()) return;
    
    const message = input.value.trim();
    alert(`Message sent: "${message}"`);
    input.value = '';
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        closeRequestModal();
    }
});

// Request modal functions
function openRequestModal(name, role) {
    const modal = document.getElementById('request-modal');
    const modalName = document.getElementById('modal-name');
    const modalRole = document.getElementById('modal-role');
    const modalAvatar = document.getElementById('modal-avatar');
    
    if (modal && modalName && modalRole && modalAvatar) {
        modalName.textContent = name;
        modalRole.textContent = role;
        modalAvatar.textContent = name.split(' ').map(n => n[0]).join('');
        modal.style.display = 'flex';
    }
}

function closeRequestModal() {
    const modal = document.getElementById('request-modal');
    if (modal) {
        modal.style.display = 'none';
        // Reset form
        const helpTopic = document.getElementById('help-topic');
        const challengeDescription = document.getElementById('challenge-description');
        const experienceLevel = document.getElementById('experience-level');
        const sessionFormat = document.getElementById('session-format');
        
        if (helpTopic) helpTopic.value = '';
        if (challengeDescription) challengeDescription.value = '';
        if (experienceLevel) experienceLevel.value = '';
        if (sessionFormat) sessionFormat.value = '';
    }
}

function submitRequest(event) {
    event.preventDefault();
    
    const name = document.getElementById('modal-name').textContent;
    const topic = document.getElementById('help-topic').value;
    const challenge = document.getElementById('challenge-description').value;
    const level = document.getElementById('experience-level').value;
    const format = document.getElementById('session-format').value;
    
    // Create success notification
    showSuccessNotification(`Request sent to ${name}! They'll respond within 24 hours.`);
    
    closeRequestModal();
}

// Referral modal simple flow
function openReferralModal(mentorName, company) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>Ask ${mentorName} for a Referral</h3>
                <button class="close-btn" onclick="this.closest('.modal-overlay').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <p class="small">Company: <strong>${company}</strong></p>
                <form onsubmit="return sendReferralRequest(event, '${mentorName}', '${company}')">
                    <div class="form-group">
                        <label>Role/Job Link</label>
                        <input id="ref-role" placeholder="e.g., SDE Intern or job URL" required />
                    </div>
                    <div class="form-group">
                        <label>Why you're a good fit</label>
                        <textarea id="ref-reason" rows="4" placeholder="Briefly explain your fit" required></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                        <button type="submit" class="btn-primary">Send Request</button>
                    </div>
                </form>
            </div>
        </div>`;
    document.body.appendChild(modal);
}

function sendReferralRequest(e, mentorName, company) {
    e.preventDefault();
    const role = document.getElementById('ref-role').value.trim();
    const reason = document.getElementById('ref-reason').value.trim();
    if (!role || !reason) return false;
    showSuccessNotification(`Referral request sent to ${mentorName} for ${company}.`);
    document.querySelector('.modal-overlay')?.remove();
    return false;
}

window.openReferralModal = openReferralModal;
window.sendReferralRequest = sendReferralRequest;

function showSuccessNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
        z-index: 9999;
        transform: translateX(100%);
        transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 500;
    `;
    
    notification.innerHTML = `
        <span style="font-size: 1.2rem;">✓</span>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// Messages functionality
function markAllRead() {
    const unreadItems = document.querySelectorAll('.message-item.unread');
    unreadItems.forEach(item => {
        item.classList.remove('unread');
    });
    showSuccessNotification('All messages marked as read!');
}

function openReplyModal(mentorName) {
    const message = prompt(`Reply to ${mentorName}:`);
    if (message && message.trim()) {
        showSuccessNotification(`Reply sent to ${mentorName}!`);
    }
}

function openScheduleModal(mentorName) {
    const confirmed = confirm(`Schedule a session with ${mentorName}?`);
    if (confirmed) {
        showSuccessNotification(`Session request sent to ${mentorName}!`);
    }
}

function sendQuickReply() {
    const input = document.getElementById('quick-reply-input');
    if (!input || !input.value.trim()) return;
    
    const message = input.value.trim();
    showSuccessNotification('Quick message sent!');
    input.value = '';
}


document.addEventListener('DOMContentLoaded', function() {
    // Initialize page functionality
});

// Profile dropdown functionality
function toggleProfileDropdown() {
    const dropdown = document.getElementById('profile-menu');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const profileAvatar = document.getElementById('nav-avatar');
    const profileMenu = document.getElementById('profile-menu');
    
    if (profileAvatar && profileMenu) {
        profileAvatar.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleProfileDropdown();
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!profileAvatar.contains(e.target) && !profileMenu.contains(e.target)) {
                profileMenu.classList.remove('active');
            }
        });
    }
});

function viewProfile() {
    window.location.href = 'profile.html';
}

function editProfile() {
    openEditProfileModal();
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('user');
        window.location.href = 'auth.html';
    }
}

function openEditProfileModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>Edit Profile</h3>
                <button class="close-btn" onclick="closeEditProfileModal()">&times;</button>
            </div>
            <div class="modal-body">
                <form onsubmit="saveProfile(event)">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="edit-name" value="Abhiram Modukuru" required>
                    </div>
                    <div class="form-group">
                        <label>Bio</label>
                        <textarea id="edit-bio" rows="3" placeholder="Tell us about yourself...">Computer Science student passionate about AI/ML and web development.</textarea>
                    </div>
                    <div class="form-group">
                        <label>Skills</label>
                        <input type="text" id="edit-skills" value="JavaScript, Python, React, Machine Learning" placeholder="Comma-separated skills">
                    </div>
                    <div class="form-group">
                        <label>Year/Experience</label>
                        <select id="edit-year">
                            <option value="1st Year">1st Year</option>
                            <option value="2nd Year" selected>2nd Year</option>
                            <option value="3rd Year">3rd Year</option>
                            <option value="4th Year">4th Year</option>
                            <option value="Graduate">Graduate</option>
                        </select>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" onclick="closeEditProfileModal()">Cancel</button>
                        <button type="submit" class="btn-primary">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function closeEditProfileModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
    }
}

function saveProfile(event) {
    event.preventDefault();
    showSuccessNotification('Profile updated successfully!');
    closeEditProfileModal();
}

// Close profile dropdown when clicking outside
document.addEventListener('click', function(event) {
    const profileDropdown = document.querySelector('.profile-dropdown');
    const profileMenu = document.getElementById('profile-menu');
    
    if (profileMenu && !profileDropdown.contains(event.target)) {
        profileMenu.classList.remove('active');
    }
});

// Export functions for global access
window.openRequestModal = openRequestModal;
window.closeRequestModal = closeRequestModal;
window.submitRequest = submitRequest;
window.markAllRead = markAllRead;
window.openReplyModal = openReplyModal;
window.openScheduleModal = openScheduleModal;
window.sendQuickReply = sendQuickReply;
window.toggleNotifications = toggleNotifications;
window.clearAllNotifications = clearAllNotifications;
window.toggleProfileDropdown = toggleProfileDropdown;
window.viewProfile = viewProfile;
window.editProfile = editProfile;
window.logout = logout;
window.closeEditProfileModal = closeEditProfileModal;
window.saveProfile = saveProfile;
