document.addEventListener('DOMContentLoaded', () => {
    // 1. DATA STRUCTURE
    const schedule = [
        { start: "08:00", end: "08:30", name: "Sabbath School" },
        { start: "08:40", end: "09:20", name: "Lesson Discussion" },
        { start: "09:30", end: "11:20", name: "Song Service" },
        { start: "11:30", end: "12:30", name: "Divine Service" },
        { start: "12:40", end: "13:30", name: "Lunch" },
        { start: "13:40", end: "15:00", name: "Song Service" },
        { start: "15:10", end: "16:00", name: "Kinyanjui" },
        { start: "16:10", end: "16:40", name: "Song Session" },
        { start: "16:50", end: "17:00", name: "Vote of Thanks" }
    ];

    // 2. ENTRANCE ANIMATION
    // This gives that smooth Dribbble/Apple-style fade-in when you open the site
    const cards = document.querySelectorAll('.card, .now-playing');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100); 
    });

// 3. TIME LOGIC FUNCTIONS
    function getCurrentSession() {
        const now = new Date();
        const currentTime = now.getHours() * 60 + now.getMinutes();

        for (let session of schedule) {
            let [sh, sm] = session.start.split(":").map(Number);
            let [eh, em] = session.end.split(":").map(Number);

            let startTime = sh * 60 + sm;
            let endTime = eh * 60 + em;

            if (currentTime >= startTime && currentTime <= endTime) {
                return session.name;
            }
        }
        return "Break / No Active Session";
    }

    function updateNowPlaying() {
        const currentSessionName = getCurrentSession();
        
        // Update the top Dashboard text
        const sessionElement = document.getElementById("currentSession");
        if (sessionElement) {
            sessionElement.textContent = currentSessionName;
        }

        // Update the Cards in the grid
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const cardTitle = card.querySelector('h3').textContent.replace(/[^\w\s]/gi, '').trim();
            const cleanSessionName = currentSessionName.replace(/[^\w\s]/gi, '').trim();
            
            // Remove active class from everyone first
            card.classList.remove('active-now');

            // If the card matches the current time, add the glow class
            if (cardTitle === cleanSessionName) {
                card.classList.add('active-now');
            }
        });
    }

    // 4. INITIALIZE TRACKING
    setInterval(updateNowPlaying, 1000);
    updateNowPlaying();
    // Console log for debugging
    console.log("Timetable Engine Started. Monitoring current session...");
});