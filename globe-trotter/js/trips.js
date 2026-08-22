/**
 * trips.js — Hornet My Trips Page
 * Full list, filter, search, sort, delete
 */

const TRIP_IMAGES = [
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1539916173177-43c9f54a00f0?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80',
];

let allTrips = [];
let pendingDeleteId = null;
let pendingDeleteName = '';

document.addEventListener('DOMContentLoaded', async () => {
  const session = await requireAuth();
  if (!session) return;
  setUserAvatar(session);
  setupLogout();
  setupMobileNav();
  setActiveNav('trips');
  await loadTrips(session.user.id);
  setupFilters();
  setupSearch();
  setupSort();
  setupDeleteModal();
});

async function loadTrips(userId) {
  const grid = document.getElementById('trips-grid');
  renderSkeletonCards(grid, 6);

  const { data: trips, error } = await supabaseClient
    .from('trips')
    .select('*, trip_destinations(count), hotel_bookings(cost)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    grid.innerHTML = `<p class="text-[#ba1a1a] text-sm col-span-full">Error loading trips: ${escapeHTML(error.message)}</p>`;
    return;
  }

  allTrips = trips || [];
  const count = allTrips.length;
  const countEl = document.getElementById('trips-count');
  if (countEl) countEl.textContent = count === 0 ? 'No trips yet — plan your first adventure!' : `${count} trip${count !== 1 ? 's' : ''} planned`;
  renderTrips(allTrips);
}

function renderTrips(trips) {
  const grid = document.getElementById('trips-grid');
  if (!grid) return;

  if (trips.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-20 text-center">
        <span class="material-symbols-outlined text-[72px] text-[#c0c7d2] mb-4">travel_explore</span>
        <h4 class="text-xl font-bold text-[#191c1d] mb-2">No trips found</h4>
        <p class="text-[#707882] text-sm mb-6 max-w-sm">Try adjusting your filters, or plan a brand new trip.</p>
        <a href="create-trip.html" class="px-6 py-3 bg-[#005e97] text-white text-sm font-semibold rounded-xl hover:bg-[#0077be] transition-colors">
          Plan New Trip
        </a>
      </div>`;
    return;
  }

  grid.innerHTML = trips.map((trip, i) => {
    const img = TRIP_IMAGES[i % TRIP_IMAGES.length];
    const status = tripStatus(trip.start_date, trip.end_date);
    const destCount = trip.trip_destinations?.[0]?.count || 0;
    const totalCost = (trip.hotel_bookings || []).reduce((s, h) => s + parseFloat(h.cost || 0), 0);

    return `
      <div class="bg-white rounded-xl overflow-hidden border border-[#eceeef] shadow-sm hover:shadow-lg transition-all group">
        <div class="h-44 relative overflow-hidden">
          <img src="${img}" alt="${escapeHTML(trip.trip_name)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${status.cls}">${status.label}</span>
          <button onclick="openDeleteModal('${trip.id}', '${escapeHTML(trip.trip_name).replace(/'/g, "\\'")}')"
            class="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-[#ba1a1a] hover:bg-[#ffdad6] transition-colors opacity-0 group-hover:opacity-100" title="Delete trip">
            <span class="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
        <div class="p-4">
          <h4 class="font-bold text-[#191c1d] text-base mb-1 truncate">${escapeHTML(trip.trip_name)}</h4>
          <p class="text-xs text-[#707882] flex items-center gap-1 mb-1">
            <span class="material-symbols-outlined text-[14px]">calendar_month</span>
            ${formatDate(trip.start_date)} → ${formatDate(trip.end_date)}
          </p>
          <div class="flex items-center gap-3 mb-4 text-xs text-[#707882]">
            <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">person</span>${escapeHTML(trip.traveler_name || '—')}</span>
            ${destCount ? `<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">location_on</span>${destCount} cit${destCount > 1 ? 'ies' : 'y'}</span>` : ''}
            ${totalCost > 0 ? `<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">payments</span>$${totalCost.toLocaleString()}</span>` : ''}
          </div>
          <div class="flex gap-2 border-t border-[#f2f4f5] pt-3">
            <a href="view-trip.html?id=${trip.id}" class="flex-1 flex items-center justify-center gap-1 py-2 bg-[#f2f4f5] hover:bg-[#e6e8e9] rounded-lg text-xs font-semibold text-[#191c1d] transition-colors">
              <span class="material-symbols-outlined text-[16px]">visibility</span>View
            </a>
            <a href="itinerary.html?id=${trip.id}" class="flex-1 flex items-center justify-center gap-1 py-2 bg-[#e6ffec] hover:bg-[#006740]/20 rounded-lg text-xs font-semibold text-[#006740] transition-colors">
              <span class="material-symbols-outlined text-[16px]">calendar_view_week</span>Itinerary
            </a>
            <a href="edit-trip.html?id=${trip.id}" class="flex-1 flex items-center justify-center gap-1 py-2 bg-[#005e97] hover:bg-[#0077be] rounded-lg text-xs font-semibold text-white transition-colors">
              <span class="material-symbols-outlined text-[16px]">edit</span>Edit
            </a>
          </div>
        </div>
      </div>`;
  }).join('');
}

function getFilteredTrips(filterType, searchQuery, sortBy) {
  const now = new Date();
  let result = [...allTrips];

  // Filter by status
  if (filterType !== 'all') {
    result = result.filter(t => {
      const start = new Date(t.start_date + 'T00:00:00');
      const end   = new Date(t.end_date   + 'T00:00:00');
      if (filterType === 'upcoming')   return now < start;
      if (filterType === 'completed')  return now > end;
      if (filterType === 'inprogress') return now >= start && now <= end;
      return true;
    });
  }

  // Search
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    result = result.filter(t =>
      (t.trip_name || '').toLowerCase().includes(q) ||
      (t.traveler_name || '').toLowerCase().includes(q) ||
      (t.description || '').toLowerCase().includes(q)
    );
  }

  // Sort
  result.sort((a, b) => {
    if (sortBy === 'newest')     return new Date(b.created_at) - new Date(a.created_at);
    if (sortBy === 'oldest')     return new Date(a.created_at) - new Date(b.created_at);
    if (sortBy === 'name')       return (a.trip_name || '').localeCompare(b.trip_name || '');
    if (sortBy === 'start_date') return new Date(a.start_date) - new Date(b.start_date);
    return 0;
  });

  return result;
}

let activeFilter = 'all', activeSearch = '', activeSort = 'newest';

function refresh() {
  renderTrips(getFilteredTrips(activeFilter, activeSearch, activeSort));
}

function setupFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-[#005e97]', 'text-white');
        b.classList.add('text-[#404751]', 'hover:bg-[#f2f4f5]');
      });
      btn.classList.add('bg-[#005e97]', 'text-white');
      btn.classList.remove('text-[#404751]', 'hover:bg-[#f2f4f5]');
      activeFilter = btn.getAttribute('data-filter');
      refresh();
    });
  });
}

function setupSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;
  let debounceTimer;
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => { activeSearch = input.value; refresh(); }, 200);
  });
}

function setupSort() {
  const select = document.getElementById('sort-select');
  if (!select) return;
  select.addEventListener('change', () => { activeSort = select.value; refresh(); });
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
      allTrips = allTrips.filter(t => t.id !== pendingDeleteId);
      showToast(`"${pendingDeleteName}" deleted successfully.`, 'success');
      refresh();
    }

    document.getElementById('delete-modal').classList.add('hidden');
    pendingDeleteId = null;
    btn.textContent = 'Delete';
    btn.disabled = false;

    // Update count
    const countEl = document.getElementById('trips-count');
    const total = allTrips.length;
    if (countEl) countEl.textContent = total === 0 ? 'No trips yet — plan your first adventure!' : `${total} trip${total !== 1 ? 's' : ''} planned`;
  });
}
