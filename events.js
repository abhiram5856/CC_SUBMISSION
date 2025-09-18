// events.js - Events and Opportunities functionality

document.addEventListener('DOMContentLoaded', () => {
    // Section elements
    const listEl = document.getElementById('eventsList');
    const loadingEl = document.getElementById('eventsLoading');
    const feedSection = document.getElementById('feedSection');
    const detailsSection = document.getElementById('detailsSection');
    const eventDetails = document.getElementById('eventDetails');
    const oppsSection = document.getElementById('oppsSection');
    const oppsList = document.getElementById('oppsList');
    
    // Filter elements
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const clearFilters = document.getElementById('clearFilters');
    const oppsSearch = document.getElementById('oppsSearch');
    const oppsTypeFilter = document.getElementById('oppsTypeFilter');
    const oppsFieldFilter = document.getElementById('oppsFieldFilter');
    
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    
    // Theme toggle functionality
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            themeToggle.innerHTML = isDark ? '☀️' : '🌙';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
        
        // Load saved theme
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.innerHTML = '☀️';
        }
    }
    
    // Event listeners for section switching
    document.getElementById('eventsBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('feed');
    });
    
    document.getElementById('oppsBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('opps');
        // Scroll to opportunities section
        setTimeout(() => {
            const oppsSection = document.getElementById('oppsSection');
            if (oppsSection) {
                oppsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 50);
    });
    
    document.getElementById('backToFeed').onclick = (e) => {
        e.preventDefault();
        showSection('feed');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    // Filter events
    searchInput?.addEventListener('input', filterEvents);
    categoryFilter?.addEventListener('change', filterEvents);
    dateFilter?.addEventListener('change', filterEvents);
    clearFilters?.addEventListener('click', resetFilters);
    
    // Opportunity filters
    oppsSearch?.addEventListener('input', filterOpportunities);
    oppsTypeFilter?.addEventListener('change', filterOpportunities);
    oppsFieldFilter?.addEventListener('change', filterOpportunities);
    
    // Initialize
    showSection('feed');
    hideLoading();

    function showSection(which) {
        [feedSection, detailsSection, oppsSection].forEach(s => s?.classList.add('hidden'));
        if (which === 'feed') {
            feedSection?.classList.remove('hidden');
            // Scroll to top when showing feed
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (which === 'details') detailsSection?.classList.remove('hidden');
        if (which === 'opps') {
            oppsSection?.classList.remove('hidden');
            filterOpportunities();
            // Smooth scroll to the opportunities section
            setTimeout(() => {
                oppsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }

    function showLoading() {
        if (loadingEl) loadingEl.style.display = 'block';
    }
    
    function hideLoading() {
        if (loadingEl) loadingEl.style.display = 'none';
    }
    
    function filterEvents() {
        const searchTerm = searchInput.value.toLowerCase();
        const category = categoryFilter.value;
        const dateFilterValue = dateFilter.value;
        
        const eventCards = document.querySelectorAll('.event-card');
        let hasVisible = false;
        
        eventCards.forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = card.querySelector('.event-description')?.textContent.toLowerCase() || '';
            const eventCategory = card.dataset.category || '';
            const eventDate = card.dataset.date || '';
            const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
            const matchesCategory = !category || eventCategory === category;
            
            // Date filtering
            let matchesDate = true;
            if (dateFilterValue) {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const eventDateObj = new Date(eventDate);
                
                switch(dateFilterValue) {
                    case 'today':
                        matchesDate = isSameDay(today, eventDateObj);
                        break;
                    case 'week':
                        const nextWeek = new Date(today);
                        nextWeek.setDate(today.getDate() + 7);
                        matchesDate = eventDateObj >= today && eventDateObj <= nextWeek;
                        break;
                    case 'month':
                        const nextMonth = new Date(today);
                        nextMonth.setMonth(today.getMonth() + 1);
                        matchesDate = eventDateObj >= today && eventDateObj <= nextMonth;
                        break;
                    case 'upcoming':
                        matchesDate = eventDateObj >= today;
                        break;
                }
            }
            
            if (matchesSearch && matchesCategory && matchesDate) {
                card.style.display = 'flex';
                hasVisible = true;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Show/hide no results message
        const noResults = document.getElementById('noResults');
        if (noResults) {
            noResults.style.display = hasVisible ? 'none' : 'block';
        }
    }
    
    function isSameDay(date1, date2) {
        return date1.getFullYear() === date2.getFullYear() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getDate() === date2.getDate();
    }
    
    function resetFilters() {
        searchInput.value = '';
        categoryFilter.value = '';
        dateFilter.value = '';
        filterEvents();
    }

    async function renderMine() {
        myListEl.innerHTML = '';
        if (!firebaseAuth.currentUser) { myEmptyEl.classList.remove('hidden'); return; }
        const snap = await collections.events().where('createdBy', '==', firebaseAuth.currentUser.uid).orderBy('createdAt', 'desc').get();
        if (snap.empty) { myEmptyEl.classList.remove('hidden'); return; }
        myEmptyEl.classList.add('hidden');
        snap.forEach(doc => myListEl.appendChild(eventCard(doc.id, doc.data(), true)));
    }

    // Event card click handlers
    document.addEventListener('click', (e) => {
        // Handle event registration
        if (e.target.classList.contains('event-register')) {
            const eventCard = e.target.closest('.event-card');
            const eventTitle = eventCard?.querySelector('h3')?.textContent;
            alert(`Thank you for registering for: ${eventTitle}\nYou will receive a confirmation email shortly.`);
        }
        
        // Handle opportunity application
        if (e.target.classList.contains('apply-btn')) {
            e.preventDefault();
            const opportunityCard = e.target.closest('.opportunity-card');
            if (opportunityCard) {
                const position = opportunityCard.querySelector('h3')?.textContent || 'this position';
                const company = opportunityCard.querySelector('.company-name')?.textContent || 'the company';
                showApplicationForm(position, company);
            }
        }
    });

    function showDetails(id, e) {
        eventDetails.innerHTML = `
            <h2>${e.title}</h2>
            <div class="event-info">
                <div class="event-info-item"><h4>Date</h4><p>${e.date || '-'}</p></div>
                <div class="event-info-item"><h4>Time</h4><p>${e.time || '-'}</p></div>
                <div class="event-info-item"><h4>Venue</h4><p>${e.venue || '-'}</p></div>
                <div class="event-info-item"><h4>Category</h4><p>${e.category || 'General'}</p></div>
                ${e.organizer ? `<div class="event-info-item"><h4>Organizer</h4><p>${e.organizerType || 'Club'} - ${e.organizer}</p></div>` : ''}
            </div>
            <div class="event-description">
                <h4>Description</h4>
                <p>${(e.description || '').replace(/\n/g,'<br>')}</p>
            </div>
            <div class="event-actions">
                ${e.registrationLink ? `<a class="register-button" href="${e.registrationLink}" target="_blank">Register</a>` : ''}
            </div>
        `;
        showSection('details');
    }

    // Filter opportunities
    function filterOpportunities() {
        const searchTerm = oppsSearch?.value.toLowerCase() || '';
        const typeFilter = oppsTypeFilter?.value || '';
        const fieldFilter = oppsFieldFilter?.value || '';
        
        const opportunityCards = document.querySelectorAll('.opportunity-card');
        let hasVisible = false;
        
        opportunityCards.forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = card.querySelector('.opportunity-details p')?.textContent.toLowerCase() || '';
            const opportunityType = card.dataset.type || '';
            const opportunityField = card.dataset.field || '';
            
            const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
            const matchesType = !typeFilter || opportunityType === typeFilter;
            const matchesField = !fieldFilter || opportunityField === fieldFilter;
            
            if (matchesSearch && matchesType && matchesField) {
                card.style.display = 'flex';
                hasVisible = true;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Show/hide no results message
        if (oppsEmpty) {
            oppsEmpty.style.display = hasVisible ? 'none' : 'block';
        }
    }
    
    // Show application form for opportunities
    function showApplicationForm(position, company) {
        const formHtml = `
            <div class="modal" id="applicationModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Apply for ${position}</h3>
                        <button class="close-btn" onclick="document.getElementById('applicationModal').remove()">&times;</button>
                    </div>
                    <form id="applicationForm" class="modal-form">
                        <input type="hidden" name="position" value="${position}">
                        <input type="hidden" name="company" value="${company}">
                        
                        <div class="form-group">
                            <label for="fullName">Full Name</label>
                            <input type="text" id="fullName" name="fullName" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="phone">Phone Number</label>
                            <input type="tel" id="phone" name="phone" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="resume">Resume (PDF, max 5MB)</label>
                            <input type="file" id="resume" name="resume" accept=".pdf" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="coverLetter">Cover Letter</label>
                            <textarea id="coverLetter" name="coverLetter" rows="5" required></textarea>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn ghost" onclick="document.getElementById('applicationModal').remove()">Cancel</button>
                            <button type="submit" class="btn solid">Submit Application</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        // Add modal to the page
        document.body.insertAdjacentHTML('beforeend', formHtml);
        
        // Handle form submission
        const form = document.getElementById('applicationForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                // Here you would typically send the form data to your server
                alert('Application submitted successfully!');
                document.getElementById('applicationModal').remove();
            });
        }
    }

    // Create form
    const form = document.getElementById('createEventForm');
    const posterInput = document.getElementById('posterInput');
    const posterPreview = document.getElementById('posterPreview');
    const previewImg = document.getElementById('previewImage');

    posterInput.addEventListener('change', () => {
        const file = posterInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                previewImg.src = reader.result;
                posterPreview.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        } else {
            posterPreview.classList.add('hidden');
        }
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!firebaseAuth.currentUser) { alert('Please sign in to create events.'); return; }
        const data = Object.fromEntries(new FormData(form).entries());
        await collections.events().add({
            ...data,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            createdBy: firebaseAuth.currentUser.uid,
            createdByEmail: firebaseAuth.currentUser.email
        });
        form.reset();
        posterPreview.classList.add('hidden');
        showSection('feed');
        renderFeed();
        renderMine();
    });

    // Initial render
    renderFeed();
    renderMine();

    async function renderOpps() {
        oppsList.innerHTML = '';
        let ref = collections.events ? firestore.collection('opportunities') : firestore.collection('opportunities');
        const snap = await ref.orderBy('createdAt','desc').get();
        if (snap.empty) { oppsEmpty.classList.remove('hidden'); return; }
        oppsEmpty.classList.add('hidden');
        const term = (oppsSearch && oppsSearch.value ? oppsSearch.value.toLowerCase() : '');
        snap.forEach(doc => {
            const o = doc.data();
            if (term && !(`${o.title||''} ${o.company||''} ${o.type||''}`.toLowerCase().includes(term))) return;
            const el = document.createElement('div');
            el.className = 'feature';
            el.innerHTML = `
                <h4>${o.title || 'Opportunity'}</h4>
                <p class="small">${o.company || 'Company'} • ${o.type || 'Internship/Contract'}</p>
                <p>${o.description || ''}</p>
                <div class="card-actions">
                    ${o.applyLink ? `<a class="btn" href="${o.applyLink}" target="_blank">Apply</a>` : ''}
                </div>
            `;
            oppsList.appendChild(el);
        });
    }

    if (oppsSearch) {
        oppsSearch.addEventListener('input', renderOpps);
    }
});


