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
        if (!tripsGrid) return;
        try {
            const { data: trips, error } = await supabaseClient
                .from('trips')
                .select('*')
                .order('start_date', { ascending: true });

            if (error) throw error;

            if (trips.length === 0) {
                tripsGrid.innerHTML = `
                    <div class="col-span-full text-center py-12 bg-white rounded-xl border border-surface-container shadow-sm">
                        <span class="material-symbols-outlined text-[48px] text-outline mb-2">flight_takeoff</span>
                        <p class="text-on-surface-variant font-medium">You have no upcoming trips.</p>
                        <a href="create-trip.html" class="inline-block mt-4 bg-primary text-on-primary px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-surface-tint active:scale-95 transition-all">Plan One Today</a>
                    </div>
                `;
                return;
            }

            const images = [
                "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80"
            ];

            tripsGrid.innerHTML = trips.map((trip, idx) => {
                const isCompleted = new Date(trip.end_date) < new Date();
                const badgeText = isCompleted ? 'COMPLETED' : 'UPCOMING';
                const badgeClass = isCompleted ? 'bg-surface-variant text-on-surface-variant' : 'bg-primary-container text-on-primary-container';
                const imageUrl = images[idx % images.length];

                return `
                    <div class="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-surface-container hover:shadow-md transition-shadow group relative">
                        <div class="h-48 bg-surface-container-highest relative overflow-hidden">
                            <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="${imageUrl}" alt="Travel destination"/>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div class="absolute top-4 right-4 bg-white/90 p-1.5 rounded-full shadow-sm text-on-surface-variant cursor-pointer hover:text-secondary transition-colors">
                                <span class="material-symbols-outlined text-[20px]">favorite</span>
                            </div>
                        </div>
                        <div class="p-5">
                            <div class="flex justify-between items-start mb-2">
                                <h4 class="font-title-lg text-title-lg text-on-surface font-bold">${escapeHTML(trip.trip_name)}</h4>
                                <span class="${badgeClass} px-2.5 py-1 rounded-full font-label-caps text-label-caps text-[10px]">${badgeText}</span>
                            </div>
                            <p class="text-xs text-outline mb-2 line-clamp-1">${trip.description ? escapeHTML(trip.description) : 'No description provided.'}</p>
                            <p class="font-body-sm text-body-sm text-outline flex items-center gap-1 mb-4">
                                <span class="material-symbols-outlined text-[16px]">calendar_month</span> ${formatDate(trip.start_date)} - ${formatDate(trip.end_date)}
                            </p>
                            <div class="flex justify-between items-center border-t border-surface-container-low pt-4 mt-2">
                                <span class="font-body-sm text-body-sm text-on-surface-variant font-medium">${trip.traveler_name ? escapeHTML(trip.traveler_name) : '1 Traveler'}</span>
                                <div class="flex gap-2">
    <a href="create-trip.html?edit_id=${trip.id}" class="p-2 text-outline hover:text-primary transition-colors bg-surface-container-low rounded-lg" title="Edit Trip">
        <span class="material-symbols-outlined text-[20px]">edit</span>
    </a>
    <a href="view-trip.html?id=${trip.id}" class="p-2 text-outline hover:text-primary transition-colors bg-surface-container-low rounded-lg" title="View Details">
        <span class="material-symbols-outlined text-[20px]">visibility</span>
    </a>
</div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

        } catch (error) {
            console.error('Error fetching trips:', error);
            tripsGrid.innerHTML = '<p class="error-msg text-center text-error font-semibold col-span-full py-8">Failed to load trips.</p>';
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
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            await supabaseClient.auth.signOut();
            window.location.href = 'index.html';
        });
    }

    const planTripBtn = document.getElementById('plan-trip-btn');
    if (planTripBtn) {
        planTripBtn.addEventListener('click', () => {
            window.location.href = 'create-trip.html';
        });
    }

    loadTrips();
});
