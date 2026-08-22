/**
 * dashboard.js — Hornet Dashboard
 * Auth guard → load trips → stats → budget → delete trip
 */

const TRIP_IMAGES = [
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1539916173177-43c9f54a00f0?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80',
];

let pendingDeleteId = null;
let pendingDeleteName = '';
let currentUserId = null;

document.addEventListener('DOMContentLoaded', async () => {
  // Auth guard
  const session = await requireAuth();
  if (!session) return;

  currentUserId = session.user.id;
  setUserAvatar(session);
  setupLogout();
  setupMobileNav();
  setActiveNav('dashboard');

  // Greet
  const firstName = (session.user.user_metadata?.full_name || session.user.email || '').split(/[ @]/)[0];
  const h2 = document.querySelector('main h2');
  if (h2) h2.textContent = `Welcome back, ${firstName}! 👋`;

  await loadDashboard(currentUserId);
  setupDeleteModal();
});

async function loadDashboard(userId) {
  const grid = document.getElementById('trips-grid');
  renderSkeletonCards(grid, 2);

  try {
    // Fetch trips + destination counts
    const { data: trips, error } = await supabaseClient
      .from('trips')
      .select('*, trip_destinations(count), hotel_bookings(cost)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(4);

    if (error) throw error;

    // Update stats
    const now = new Date();
    let upcoming = 0, completed = 0, hotels = 0;
    (trips || []).forEach(t => {
      const end = new Date(t.end_date + 'T00:00:00');
      const start = new Date(t.start_date + 'T00:00:00');
      if (now < start) upcoming++;
      if (now > end)   completed++;
      hotels += (t.hotel_bookings || []).length;
    });

    document.getElementById('stat-total')?.setAttribute('textContent', '');
    setTextContent('stat-total', trips?.length || 0);
    setTextContent('stat-upcoming',  upcoming);
    setTextContent('stat-completed', completed);
    setTextContent('stat-hotels',    hotels);

    const countEl = document.getElementById('trip-count-text');
    if (countEl) {
      const total = trips?.length || 0;
      countEl.textContent = total === 0
        ? "You haven't planned any trips yet."
        : `You have ${total} trip${total > 1 ? 's' : ''} planned.`;
    }

    // Render trip cards
    if (!trips || trips.length === 0) {
      grid.innerHTML = `
        <div class="sm:col-span-2 flex flex-col items-center justify-center py-16 bg-white rounded-xl border border-dashed border-[#c0c7d2] text-center">
          <span class="material-symbols-outlined text-[64px] text-[#c0c7d2] mb-4">flight_takeoff</span>
          <h4 class="text-lg font-semibold text-[#191c1d] mb-2">No trips yet</h4>
          <p class="text-sm text-[#707882] mb-6 max-w-xs">Your adventures start here. Plan your first trip and we'll track every city, stay, and date.</p>
          <a href="create-trip.html" class="px-5 py-2.5 bg-[#005e97] text-white text-sm font-semibold rounded-xl hover:bg-[#0077be] transition-colors">
            Plan Your First Trip
          </a>
        </div>`;
      document.getElementById('budget-summary').innerHTML = `<p class="text-sm text-[#707882]">No trip data yet. Create a trip to see budget tracking here.</p>`;
      return;
    }

    grid.innerHTML = (trips || []).map((trip, i) => {
      const img = TRIP_IMAGES[i % TRIP_IMAGES.length];
      const status = tripStatus(trip.start_date, trip.end_date);
      const destCount = trip.trip_destinations?.[0]?.count || 0;
      return `
        <div class="bg-white rounded-xl overflow-hidden border border-[#eceeef] shadow-sm hover:shadow-md transition-shadow group">
          <div class="h-44 relative overflow-hidden">
            <img src="${img}" alt="${escapeHTML(trip.trip_name)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <span class="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[11px] font-bold ${status.cls}">${status.label}</span>
          </div>
          <div class="p-4">
            <h4 class="font-bold text-[#191c1d] text-base mb-1 truncate">${escapeHTML(trip.trip_name)}</h4>
            <p class="text-xs text-[#707882] flex items-center gap-1 mb-1">
              <span class="material-symbols-outlined text-[14px]">calendar_month</span>
              ${formatDate(trip.start_date)} → ${formatDate(trip.end_date)}
            </p>
            <p class="text-xs text-[#707882] flex items-center gap-1 mb-4">
              <span class="material-symbols-outlined text-[14px]">person</span>
              ${escapeHTML(trip.traveler_name || 'Traveler')}
              ${destCount ? `&nbsp;·&nbsp;<span class="material-symbols-outlined text-[14px]">location_on</span> ${destCount} cit${destCount>1?'ies':'y'}` : ''}
            </p>
            <div class="flex gap-2 border-t border-[#f2f4f5] pt-3 mt-1">
              <a href="view-trip.html?id=${trip.id}" class="flex-1 flex items-center justify-center gap-1 py-2 bg-[#f2f4f5] hover:bg-[#e6e8e9] rounded-lg text-xs font-semibold text-[#191c1d] transition-colors">
                <span class="material-symbols-outlined text-[16px]">visibility</span> View
              </a>
              <a href="edit-trip.html?id=${trip.id}" class="flex-1 flex items-center justify-center gap-1 py-2 bg-[#005e97] hover:bg-[#0077be] rounded-lg text-xs font-semibold text-white transition-colors">
                <span class="material-symbols-outlined text-[16px]">edit</span> Edit
              </a>
              <a href="itinerary.html?id=${trip.id}" class="flex items-center justify-center gap-1 py-2 px-3 bg-[#e6ffec] hover:bg-[#006740]/20 rounded-lg text-xs font-semibold text-[#006740] transition-colors" title="View Itinerary">
                <span class="material-symbols-outlined text-[16px]">calendar_view_week</span>
              </a>
              <button onclick="openDeleteModal('${trip.id}', '${escapeHTML(trip.trip_name).replace(/'/g, "\\'")}')" class="flex items-center justify-center gap-1 py-2 px-3 bg-[#ffdad6] hover:bg-[#ba1a1a]/20 rounded-lg text-xs font-semibold text-[#ba1a1a] transition-colors" title="Delete Trip">
                <span class="material-symbols-outlined text-[16px]">delete</span>
              </button>
            </div>
          </div>
        </div>`;
    }).join('');

    // Budget summary from hotel costs
    const allCosts = (trips || []).flatMap(t => (t.hotel_bookings || []).map(h => parseFloat(h.cost || 0)));
    const totalCost = allCosts.reduce((a, b) => a + b, 0);
    const budgetEl = document.getElementById('budget-summary');
    if (budgetEl) {
      if (totalCost === 0) {
        budgetEl.innerHTML = `<p class="text-sm text-[#707882]">Add hotel bookings with costs to see your budget summary here.</p>`;
      } else {
        const pct = Math.min(100, Math.round((totalCost / (totalCost * 1.3)) * 100));
        budgetEl.innerHTML = `
          <p class="text-xs text-[#707882] uppercase font-semibold tracking-wide mb-1">Total Hotel Spend</p>
          <p class="text-3xl font-bold text-[#191c1d] mb-4">$${totalCost.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2})}</p>
          <div class="space-y-3">
            <div>
              <div class="flex justify-between text-xs mb-1"><span class="text-[#191c1d] font-medium">Hotels &amp; Stays</span><span class="text-[#707882]">$${totalCost.toFixed(2)}</span></div>
              <div class="h-2 bg-[#e6e8e9] rounded-full overflow-hidden"><div class="h-full bg-[#005e97] rounded-full" style="width:${pct}%"></div></div>
            </div>
          </div>
          <a href="trips.html" class="block text-center mt-4 py-2 border border-[#c0c7d2] rounded-lg text-xs text-[#404751] font-medium hover:bg-[#f2f4f5] transition-colors">View All Trips</a>`;
      }
    }

  } catch (err) {
    console.error('Dashboard load error:', err);
    const grid = document.getElementById('trips-grid');
    if (grid) grid.innerHTML = `<p class="text-[#ba1a1a] text-sm sm:col-span-2">Failed to load trips: ${escapeHTML(err.message)}</p>`;
  }
}

function openDeleteModal(id, name) {
  pendingDeleteId = id;
  pendingDeleteName = name;
  document.getElementById('delete-trip-name').textContent = name;
  document.getElementById('delete-modal').classList.remove('hidden');
}

function setupDeleteModal() {
  document.getElementById('cancel-delete')?.addEventListener('click', () => {
    document.getElementById('delete-modal').classList.add('hidden');
    pendingDeleteId = null;
  });

  document.getElementById('confirm-delete')?.addEventListener('click', async () => {
    if (!pendingDeleteId) return;
    const btn = document.getElementById('confirm-delete');
    btn.textContent = 'Deleting...';
    btn.disabled = true;

    const { error } = await supabaseClient.from('trips').delete().eq('id', pendingDeleteId);
    if (error) {
      showToast('Failed to delete trip: ' + error.message, 'error');
    } else {
      showToast(`"${pendingDeleteName}" deleted successfully.`, 'success');
      await loadDashboard(currentUserId);
    }

    document.getElementById('delete-modal').classList.add('hidden');
    pendingDeleteId = null;
    btn.textContent = 'Delete';
    btn.disabled = false;
  });
}

function setTextContent(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}
