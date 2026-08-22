document.addEventListener('DOMContentLoaded', async () => {
    const tripsGrid = document.getElementById('trips-grid');
    
    // Auth Check
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) {
        window.location.href = 'index.html';
        return;
    }

    // Fetch Trips
    const loadTrips = async () => {
        try {
            const { data: trips, error } = await supabaseClient
                .from('trips')
                .select('*')
                .order('start_date', { ascending: true });

            if (error) throw error;

            if (trips.length === 0) {
                tripsGrid.innerHTML = '<p class="text-muted" style="grid-column: 1/-1;">You have no upcoming trips. Plan one today!</p>';
                return;
            }

            tripsGrid.innerHTML = trips.map(trip => `
                <div class="trip-card">
                    <h3>${escapeHTML(trip.name)}</h3>
                    <p>${formatDate(trip.start_date)} to ${formatDate(trip.end_date)}</p>
                </div>
            `).join('');

        } catch (error) {
            console.error('Error fetching trips:', error);
            tripsGrid.innerHTML = '<p class="error-msg">Failed to load trips.</p>';
        }
    };

    // Utils
    const escapeHTML = (str) => str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag]));

    const formatDate = (dateStr) => {
        if (!dateStr) return 'TBD';
        return new Date(dateStr).toLocaleDateString();
    };

    // Listeners
    document.getElementById('logout-btn').addEventListener('click', async () => {
        await supabaseClient.auth.signOut();
        window.location.href = 'index.html';
    });

    document.getElementById('plan-trip-btn').addEventListener('click', () => {
        alert('Plan New Trip feature coming in Phase 2!');
    });

    loadTrips();
});
