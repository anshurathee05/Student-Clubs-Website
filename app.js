// Club Class
class Club {
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.category = data.category;
        this.categoryName = data.categoryName;
        this.image = data.image;
        this.shortDescription = data.shortDescription;
        this.fullDescription = data.fullDescription;
        this.members = data.members;
        this.president = data.president;
        this.founded = data.founded;
        this.schedule = data.schedule;
        this.location = data.location;
        this.email = data.email;
        this.phone = data.phone;
        this.social = data.social;
        this.tags = data.tags;
        this.events = data.events;
        this.gallery = data.gallery;
    }

    generateCardHTML() {
        return `
            <div class="club-card" data-club-id="${this.id}">
                <div class="club-image">
                    <img src="${this.image}" alt="${this.title}">
                    <span class="club-tag ${this.category}">${this.categoryName}</span>
                </div>
                <div class="club-content">
                    <h3 class="club-title">${this.title}</h3>
                    <p class="club-description">${this.shortDescription}</p>
                    <div class="club-stats">
                        <span class="stat"><i class="fas fa-users"></i> ${this.members}</span>
                        <span class="stat"><i class="fas fa-calendar"></i> ${this.schedule.split(' ')[0]}</span>
                    </div>
                    <div class="club-tags">
                        ${this.tags.slice(0, 2).map(tag => `<span class="tag">${tag}</span>`).join('')}
                        ${this.tags.length > 2 ? `<span class="tag-more">+${this.tags.length - 2}</span>` : ''}
                    </div>
                </div>
            </div>
        `;
    }
}

// Event Class
class Event {
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.clubId = data.clubId;
        this.clubName = data.clubName;
        this.date = data.date;
        this.time = data.time;
        this.location = data.location;
        this.category = data.category;
        this.description = data.description;
        this.image = data.image;
        this.registrationLink = data.registrationLink;
        this.featured = data.featured;
    }

    generateEventCardHTML() {
        return `
            <div class="event-full-card" data-category="${this.category}">
                ${this.featured ? '<div class="featured-badge"><i class="fas fa-star"></i> Featured</div>' : ''}
                <img src="${this.image}" alt="${this.title}" class="event-image">
                <div class="event-content">
                    <span class="event-category-badge ${this.category}">${this.category.charAt(0).toUpperCase() + this.category.slice(1)}</span>
                    <h3 class="event-title">${this.title}</h3>
                    <div class="event-club-name">
                        <i class="fas fa-users"></i>
                        <span>${this.clubName}</span>
                    </div>
                    <div class="event-meta">
                        <div class="event-meta-item">
                            <i class="far fa-calendar"></i>
                            <span>${this.date}</span>
                        </div>
                        <div class="event-meta-item">
                            <i class="far fa-clock"></i>
                            <span>${this.time}</span>
                        </div>
                        <div class="event-meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${this.location}</span>
                        </div>
                    </div>
                    <p class="event-description">${this.description}</p>
                    <button class="event-register-btn" onclick="alert('Registration feature coming soon!')">
                        Register Now
                    </button>
                </div>
            </div>
        `;
    }
}

// Modal Class
class Modal {
    constructor() {
        this.modalElement = document.getElementById('clubModal');
    }

    open(club) {
        document.getElementById('modalClubImage').src = club.image;
        document.getElementById('modalClubTitle').textContent = club.title;
        document.getElementById('modalClubDescription').textContent = club.fullDescription;
        document.getElementById('modalMembers').textContent = `${club.members} active members`;
        document.getElementById('modalPresident').textContent = club.president;
        document.getElementById('modalFounded').textContent = club.founded;
        document.getElementById('modalSchedule').textContent = club.schedule;
        document.getElementById('modalLocation').textContent = club.location;
        document.getElementById('modalEmail').textContent = club.email;

        const tagsContainer = document.getElementById('modalTags');
        tagsContainer.innerHTML = `
            <span class="modal-tag ${club.category}">${club.categoryName}</span>
            ${club.tags.map(tag => `<span class="modal-tag-secondary">${tag}</span>`).join('')}
        `;

        this.modalElement.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modalElement.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// DetailPage Class
class DetailPage {
    constructor() {
        this.pageElement = document.getElementById('detailPage');
    }

    open(club) {
        document.getElementById('detailClubImage').src = club.image;
        document.getElementById('detailClubTitle').textContent = club.title;
        document.getElementById('detailClubDescription').textContent = club.fullDescription;
        document.getElementById('detailMembers').textContent = club.members;
        document.getElementById('detailSchedule').textContent = club.schedule;
        document.getElementById('detailLocation').textContent = club.location;

        const eventsGrid = document.querySelector('#detailPage .events-grid');
        eventsGrid.innerHTML = club.events.map(event => `
            <div class="event-card">
                <img src="${event.image}" alt="Event" class="event-image">
                <div class="event-content">
                    <span class="event-date">${event.date}</span>
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-description">${event.description}</p>
                </div>
            </div>
        `).join('');

        const galleryGrid = document.querySelector('.gallery-grid');
        galleryGrid.innerHTML = club.gallery.map(item => `
            <div class="gallery-item">
                <img src="${item.image}" alt="Gallery">
                <div class="gallery-overlay">${item.caption}</div>
            </div>
        `).join('');

        document.getElementById('contactPresident').textContent = club.president;
        document.getElementById('contactEmail').textContent = club.email;
        document.getElementById('contactPhone').textContent = club.phone;
        document.getElementById('contactSocial').textContent = club.social;

        this.pageElement.classList.add('active');
        document.body.style.overflow = 'hidden';
        window.scrollTo(0, 0);
    }

    close() {
        this.pageElement.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// EventsPageManager Class
class EventsPageManager {
    constructor() {
        this.events = [];
        this.currentFilter = 'all';
    }

    async loadEvents() {
        try {
            const response = await fetch('/events.json');
            const data = await response.json();
            this.events = data.events.map(eventData => new Event(eventData));
        } catch (error) {
            console.error('Error loading events:', error);
        }
    }

    renderEvents(filter = 'all') {
        const eventsGrid = document.querySelector('.all-events-grid');
        if (!eventsGrid) return;

        let filteredEvents = this.events;

        if (filter === 'featured') {
            filteredEvents = this.events.filter(event => event.featured);
        } else if (filter !== 'all') {
            filteredEvents = this.events.filter(event => event.category === filter);
        }

        if (filteredEvents.length === 0) {
            eventsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #666;">No events found for this category.</p>';
        } else {
            eventsGrid.innerHTML = filteredEvents.map(event => event.generateEventCardHTML()).join('');
        }
    }

    setupFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                this.renderEvents(filter);
            });
        });
    }
}

// EventsPageManager - Update to fetch from backend

// Student Profile Class (OOP)
class StudentProfile {
    constructor(data) {
        this.id = data._id || data.id;
        this.firstName = data.firstName;
        this.lastName = data.lastName;
        this.email = data.email;
        this.studentId = data.studentId;
        this.course = data.course;
        this.year = data.year;
        this.profileImage = data.profileImage || 'https://via.placeholder.com/150';
        this.bio = data.bio || '';
        this.memberships = data.memberships || [];
    }

    generateProfileCardHTML() {
        return `
            <div class="student-card">
                <div class="student-image">
                    <img src="${this.profileImage}" alt="${this.firstName} ${this.lastName}">
                </div>
                <div class="student-content">
                    <h3 class="student-name">${this.firstName} ${this.lastName}</h3>
                    <p class="student-id">ID: ${this.studentId}</p>
                    <p class="student-course">${this.course} - ${this.year} Year</p>
                    ${this.bio ? `<p class="student-bio">${this.bio}</p>` : ''}
                    ${this.memberships.length > 0 ? `
                        <div class="student-clubs">
                            <span class="clubs-label">Clubs:</span>
                            <span class="clubs-count">${this.memberships.length}</span>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }
}

// Student Manager Class (OOP)
class StudentManager {
    constructor() {
        this.students = [];
        this.currentStudent = null;
    }

    async loadStudents() {
        try {
            const response = await fetch('/api/students');
            if (!response.ok) {
                // If MongoDB not connected, return empty array
                this.students = [];
                return;
            }
            const data = await response.json();
            if (Array.isArray(data)) {
                this.students = data.map(student => new StudentProfile(student));
                
                // Load memberships for each student
                for (let student of this.students) {
                    try {
                        const membershipsResponse = await fetch(`/api/memberships/student/${student.id}`);
                        if (membershipsResponse.ok) {
                            const memberships = await membershipsResponse.json();
                            student.memberships = memberships || [];
                        }
                    } catch (error) {
                        console.error(`Error loading memberships for student ${student.id}:`, error);
                        student.memberships = [];
                    }
                }
            } else {
                this.students = [];
            }
        } catch (error) {
            console.error('Error loading students:', error);
            this.students = [];
        }
    }

    async renderStudents() {
        const studentsGrid = document.getElementById('studentsGrid');
        if (!studentsGrid) return;

        if (this.students.length === 0) {
            studentsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #666; font-size: 1.1rem;">No students registered yet. <a href="/signup" style="color: #4F46E5; text-decoration: underline; font-weight: 600;">Be the first to join!</a></p>';
        } else {
            studentsGrid.innerHTML = this.students.map(student => student.generateProfileCardHTML()).join('');
        }
    }

    // Refresh students after signup
    async refreshStudents() {
        await this.loadStudents();
        await this.renderStudents();
    }

    getCurrentStudent() {
        const stored = localStorage.getItem('currentStudent');
        if (stored) {
            try {
                this.currentStudent = JSON.parse(stored);
                return this.currentStudent;
            } catch (error) {
                return null;
            }
        }
        return null;
    }
}

// Update ClubManager to work with backend
class ClubManager {
    constructor() {
        this.clubs = [];
        this.currentClub = null;
        this.modal = new Modal();
        this.detailPage = new DetailPage();
        this.eventsManager = new EventsPageManager();
        this.studentManager = new StudentManager();
        this.init();
    }

    async init() {
        await this.loadClubs();
        await this.eventsManager.loadEvents();
        await this.studentManager.loadStudents();
        this.renderClubs();
        this.studentManager.renderStudents();
        this.setupEventListeners();
        // Setup events page filters only if events page exists
        if (document.querySelector('.events-filters')) {
            this.eventsManager.setupFilters();
            this.eventsManager.renderEvents('all');
        }
        
        // Check if we're coming from signup and refresh students
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('signedup') === 'true') {
            // Update navigation to show Profile button
            this.updateNavigation();
            // Refresh students to show new profile
            setTimeout(async () => {
                await this.studentManager.refreshStudents();
                // Scroll to students section
                const studentsSection = document.querySelector('.students-section');
                if (studentsSection) {
                    studentsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
                // Remove query parameter
                window.history.replaceState({}, document.title, window.location.pathname);
            }, 500);
        } else {
            // Update navigation on page load
            this.updateNavigation();
        }
    }

    updateNavigation() {
        const currentStudent = localStorage.getItem('currentStudent');
        const signupLink = document.getElementById('signupNavLink');
        const profileLink = document.getElementById('profileNavLink');
        
        if (currentStudent && signupLink && profileLink) {
            signupLink.style.display = 'none';
            profileLink.style.display = 'block';
        } else if (signupLink && profileLink) {
            signupLink.style.display = 'block';
            profileLink.style.display = 'none';
        }
    }

    async loadClubs() {
        try {
            const response = await fetch('/api/clubs');
            if (!response.ok) {
                throw new Error('Failed to fetch clubs');
            }
            const data = await response.json();
            if (data && data.clubs && Array.isArray(data.clubs)) {
                this.clubs = data.clubs.map(clubData => new Club(clubData));
            } else {
                console.error('Invalid clubs data format:', data);
                this.showError();
            }
        } catch (error) {
            console.error('Error loading clubs:', error);
            // Try to load from JSON file as fallback
            try {
                const response = await fetch('/clubs-data.json');
                const data = await response.json();
                if (data && data.clubs) {
                    this.clubs = data.clubs.map(clubData => new Club(clubData));
                    this.renderClubs();
                } else {
                    this.showError();
                }
            } catch (fallbackError) {
                console.error('Fallback error:', fallbackError);
                this.showError();
            }
        }
    }

    renderClubs() {
        const clubsGrid = document.querySelector('.clubs-grid');
        if (clubsGrid) {
            clubsGrid.innerHTML = this.clubs.map(club => club.generateCardHTML()).join('');
            // Reattach event listeners after rendering
            this.attachClubCardListeners();
        }
    }

    attachClubCardListeners() {
        const clubCards = document.querySelectorAll('.club-card');
        clubCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const clubId = parseInt(card.getAttribute('data-club-id'));
                if (clubId) {
                    this.openModal(clubId);
                }
            });
        });
    }

    async openModal(clubId) {
        this.currentClub = this.clubs.find(club => club.id === clubId);
        if (this.currentClub) {
            // Fetch updated member count from backend
            try {
                const response = await fetch(`/api/clubs/${clubId}`);
                if (response.ok) {
                    const clubData = await response.json();
                    this.currentClub.members = clubData.members || this.currentClub.members;
                }
            } catch (error) {
                console.error('Error fetching club details:', error);
                // Continue with existing member count
            }
            this.modal.open(this.currentClub);
        }
    }

    async joinClub(clubId) {
        const currentStudent = this.studentManager.getCurrentStudent();
        if (!currentStudent) {
            alert('Please sign up first to join clubs!');
            window.location.href = '/signup';
            return;
        }

        // Show loading state
        const joinBtn = document.getElementById('joinClubBtn');
        const originalText = joinBtn.textContent;
        joinBtn.textContent = 'Joining...';
        joinBtn.disabled = true;

        try {
            const response = await fetch('/api/memberships', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    studentId: currentStudent._id,
                    clubId: clubId
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Update localStorage with new membership
                currentStudent.memberships = currentStudent.memberships || [];
                currentStudent.memberships.push({
                    clubId: clubId,
                    clubName: this.currentClub.title,
                    joinedDate: new Date()
                });
                localStorage.setItem('currentStudent', JSON.stringify(currentStudent));

                // Show success message
                alert(`Successfully joined ${this.currentClub.title}! Check your profile to see your memberships.`);
                this.modal.close();
                
                // Reload students to show updated memberships count
                await this.studentManager.loadStudents();
                this.studentManager.renderStudents();
                
                // Update club member count
                await this.loadClubs();
                this.renderClubs();
                
                // Update navigation if profile button needs to show
                this.updateNavigation();
            } else {
                alert(data.error || 'Error joining club. Please try again.');
                joinBtn.textContent = originalText;
                joinBtn.disabled = false;
            }
        } catch (error) {
            console.error('Error joining club:', error);
            alert('Network error. Please check your MongoDB connection and try again.');
            joinBtn.textContent = originalText;
            joinBtn.disabled = false;
        }
    }

    closeModal() {
        this.modal.close();
    }

    openDetailPage() {
        if (this.currentClub) {
            this.modal.close();
            setTimeout(() => {
                this.detailPage.open(this.currentClub);
            }, 300);
        }
    }

    closeDetailPage() {
        this.detailPage.close();
    }

    setupEventListeners() {
        const modalCloseBtn = document.querySelector('.modal-close');
        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', () => this.closeModal());
        }

        const detailBackBtn = document.querySelector('.detail-back-btn');
        if (detailBackBtn) {
            detailBackBtn.addEventListener('click', () => this.closeDetailPage());
        }

        // Set up Join Club button
        const joinClubBtn = document.getElementById('joinClubBtn');
        if (joinClubBtn) {
            joinClubBtn.addEventListener('click', () => {
                if (this.currentClub) {
                    this.joinClub(this.currentClub.id);
                }
            });
        }

        // Set up Know More button using event delegation
        this.modal.modalElement.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'knowMoreBtn') {
                e.preventDefault();
                e.stopPropagation();
                if (this.currentClub) {
                    this.openDetailPage();
                }
            }
        });

        window.addEventListener('click', (event) => {
            if (event.target === this.modal.modalElement) {
                this.closeModal();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                if (this.detailPage.pageElement.classList.contains('active')) {
                    this.closeDetailPage();
                } else if (this.modal.modalElement.classList.contains('active')) {
                    this.closeModal();
                }
            }
        });

        const searchInput = document.querySelector('.search-bar input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.searchClubs(e.target.value));
        }

        const filterSelect = document.querySelector('.filter-dropdown select');
        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => this.filterClubs(e.target.value));
        }
    }

    searchClubs(query) {
        const filtered = this.clubs.filter(club => 
            club.title.toLowerCase().includes(query.toLowerCase()) ||
            club.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
            club.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        this.renderFilteredClubs(filtered);
    }

    filterClubs(category) {
        if (category === 'All') {
            this.renderClubs();
        } else {
            const filtered = this.clubs.filter(club => 
                club.categoryName.toLowerCase() === category.toLowerCase()
            );
            this.renderFilteredClubs(filtered);
        }
    }

    renderFilteredClubs(clubs) {
        const clubsGrid = document.querySelector('.clubs-grid');
        if (clubsGrid) {
            if (clubs.length === 0) {
                clubsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #666;">No clubs found.</p>';
            } else {
                clubsGrid.innerHTML = clubs.map(club => club.generateCardHTML()).join('');
                // Reattach event listeners after rendering
                this.attachClubCardListeners();
            }
        }
    }

    showError() {
        const clubsGrid = document.querySelector('.clubs-grid');
        if (clubsGrid) {
            clubsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #666;">Error loading clubs. Please refresh.</p>';
        }
    }
}

// Navigation Functions
function showEventsPage() {
    window.location.href = '/events';
}

function showHome() {
    window.location.href = '/';
}

// Initialize
let clubManager;
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on events page only
    const eventsPage = document.getElementById('eventsPage');
    const isEventsPage = eventsPage && !document.getElementById('mainContent');
    
    if (isEventsPage) {
        // Initialize only events manager for events page
        const eventsManager = new EventsPageManager();
        eventsManager.loadEvents().then(() => {
            eventsManager.setupFilters();
            eventsManager.renderEvents('all');
        });
        window.eventsManager = eventsManager;
    } else {
        // Initialize full ClubManager for home page
        clubManager = new ClubManager();
        window.clubManager = clubManager;
    }
});