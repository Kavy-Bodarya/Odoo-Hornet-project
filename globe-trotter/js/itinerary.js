/**
 * itinerary.js — Hornet Day-by-Day Itinerary
 */

document.addEventListener('DOMContentLoaded', async () => {
  const session = await requireAuth();
  if (!session) return;
  setUserAvatar(session);
  setupLogout();
  setupMobileNav();

  const params = new URLSearchParams(window.location.search);
  const tripId = params.get('id');
  if (!tripId) { window.location.href = 'trips.html'; return; }

  await buildItinerary(tripId, session.user.id);
});

async function buildItinerary(tripId, userId) {
  const { data: trip, error } = await supabaseClient
    .from('trips').select('*').eq('id', tripId).eq('user_id', userId).single();
  if (error || !trip) { window.location.href = '404.html'; return; }

  const { data: destinations } = await supabaseClient
    .from('trip_destinations').select('*').eq('trip_id', tripId).order('display_order');
  const { data: hotels } = await supabaseClient
    .from('hotel_bookings').select('*').eq('trip_id', tripId);

  // Header & Banner
  document.title = `Itinerary — ${trip.trip_name}`;
  document.getElementById('itinerary-title').textContent = `${trip.trip_name} — Itinerary`;
  document.getElementById('itinerary-subtitle').textContent = `${formatDate(trip.start_date)} to ${formatDate(trip.end_date)}`;
  document.getElementById('header-trip-name').textContent = trip.trip_name;
  document.getElementById('back-to-view').href = `view-trip.html?id=${tripId}`;
  document.getElementById('edit-link').href = `edit-trip.html?id=${tripId}`;

  document.getElementById('banner-name').textContent     = trip.trip_name;
  document.getElementById('banner-dates').textContent    = `${formatDate(trip.start_date)} → ${formatDate(trip.end_date)}`;
  document.getElementById('banner-traveler').textContent = trip.traveler_name || '—';
  const status = tripStatus(trip.start_date, trip.end_date);
  const bannerStatus = document.getElementById('banner-status');
  bannerStatus.textContent  = status.label;
  bannerStatus.className = `px-3 py-1.5 rounded-full text-xs font-bold ${status.cls}`;

  // Build day-by-day array
  const days = buildDayArray(trip.start_date, trip.end_date, destinations || [], hotels || []);

  const timeline = document.getElementById('timeline');
  if (days.length === 0) {
    timeline.innerHTML = `
      <div class="bg-white rounded-2xl border border-dashed border-[#c0c7d2] p-16 text-center">
        <span class="material-symbols-outlined text-[64px] text-[#c0c7d2] mb-4 block">event_note</span>
        <h4 class="text-lg font-bold text-[#191c1d] mb-2">No dates to display</h4>
        <p class="text-sm text-[#707882]">Add destinations to build your day-by-day itinerary.</p>
      </div>`;
    return;
  }

  // Render timeline
  const lineClass = 'absolute left-[22px] top-0 bottom-0 w-0.5 bg-[#c0c7d2]';
  timeline.innerHTML = `<div class="relative pl-14">
    <div class="${lineClass}"></div>
    ${days.map((day, i) => renderDayCard(day, i)).join('')}
  </div>`;
}

function buildDayArray(startDate, endDate, destinations, hotels) {
  const days = [];
  const start = new Date(startDate + 'T00:00:00');
  const end   = new Date(endDate   + 'T00:00:00');

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    const dayNum  = Math.round((d - start) / (1000*60*60*24)) + 1;

    // Find active destination(s) for this day
    const activeDests = destinations.filter(dest => {
      const arrival   = dest.arrival_date   ? new Date(dest.arrival_date   + 'T00:00:00') : null;
      const departure = dest.departure_date ? new Date(dest.departure_date + 'T00:00:00') : null;
      const current   = new Date(dateStr + 'T00:00:00');
      return arrival && departure && current >= arrival && current <= departure;
    });

    // Find hotels checking in or out this day
    const dayHotels = hotels.filter(h => {
      const checkIn  = h.check_in_date  ? new Date(h.check_in_date  + 'T00:00:00') : null;
      const checkOut = h.check_out_date ? new Date(h.check_out_date + 'T00:00:00') : null;
      const current  = new Date(dateStr + 'T00:00:00');
      return (checkIn && checkIn.toDateString() === current.toDateString()) ||
             (checkOut && checkOut.toDateString() === current.toDateString());
    });

    // Flags
    const isArrivalDay   = activeDests.some(d => d.arrival_date   === dateStr);
    const isDepartureDay = activeDests.some(d => d.departure_date === dateStr);
    const isFirst = dayNum === 1;
    const isLast  = new Date(dateStr + 'T00:00:00').toDateString() === end.toDateString();

    days.push({ dateStr, dayNum, activeDests, dayHotels, isArrivalDay, isDepartureDay, isFirst, isLast });
  }
  return days;
}

function renderDayCard(day, index) {
  const delay = Math.min(index * 60, 400);
  const dotColor = day.isFirst || day.isLast ? '#005e97' : day.activeDests.length > 0 ? '#006740' : '#c0c7d2';
  const cityName = day.activeDests.map(d => d.city_name).join(', ') || 'In transit';

  const dateLabel = new Date(day.dateStr + 'T00:00:00').toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' });

  // Event pills
  const events = [];
  day.activeDests.forEach(dest => {
    if (dest.arrival_date === day.dateStr)
      events.push(`<span class="inline-flex items-center gap-1 px-2.5 py-1 bg-[#cfe5ff] text-[#005e97] text-xs font-semibold rounded-full"><span class="material-symbols-outlined text-[14px]">flight_land</span>Arrive ${escapeHTML(dest.city_name)}</span>`);
    if (dest.departure_date === day.dateStr)
      events.push(`<span class="inline-flex items-center gap-1 px-2.5 py-1 bg-[#ffdad6] text-[#a43c12] text-xs font-semibold rounded-full"><span class="material-symbols-outlined text-[14px]">flight_takeoff</span>Depart ${escapeHTML(dest.city_name)}</span>`);
  });
  day.dayHotels.forEach(h => {
    if (h.check_in_date === day.dateStr)
      events.push(`<span class="inline-flex items-center gap-1 px-2.5 py-1 bg-[#e6ffec] text-[#006740] text-xs font-semibold rounded-full"><span class="material-symbols-outlined text-[14px]">hotel</span>Check-in: ${escapeHTML(h.hotel_name)}</span>`);
    if (h.check_out_date === day.dateStr)
      events.push(`<span class="inline-flex items-center gap-1 px-2.5 py-1 bg-[#fff8e1] text-[#5c3e00] text-xs font-semibold rounded-full"><span class="material-symbols-outlined text-[14px]">logout</span>Check-out: ${escapeHTML(h.hotel_name)}</span>`);
  });

  return `
    <div class="day-card relative mb-6" style="animation-delay:${delay}ms">
      <!-- Timeline dot -->
      <div class="absolute left-[-38px] top-4 w-5 h-5 rounded-full border-2 border-white shadow-sm" style="background:${dotColor}"></div>

      <div class="bg-white rounded-2xl border border-[#eceeef] shadow-sm p-5 hover:shadow-md transition-shadow">
        <div class="flex items-start justify-between gap-4 mb-3">
          <div>
            <div class="flex items-center gap-2 mb-0.5">
              <span class="text-xs font-bold text-[#005e97] uppercase tracking-wide">Day ${day.dayNum}</span>
              ${day.isFirst ? '<span class="text-[10px] bg-[#005e97] text-white px-2 py-0.5 rounded-full font-bold">START</span>' : ''}
              ${day.isLast  ? '<span class="text-[10px] bg-[#a43c12] text-white px-2 py-0.5 rounded-full font-bold">END</span>'   : ''}
            </div>
            <h4 class="font-bold text-[#191c1d] text-base">${dateLabel}</h4>
          </div>
          <div class="flex items-center gap-1.5 text-sm text-[#404751] font-medium flex-shrink-0">
            <span class="material-symbols-outlined text-[18px] text-[#006740]">location_on</span>
            ${escapeHTML(cityName)}
          </div>
        </div>

        ${events.length > 0 ? `<div class="flex flex-wrap gap-2 mb-4">${events.join('')}</div>` : ''}

        <!-- Activities placeholder -->
        <div class="border-t border-[#f2f4f5] pt-3 mt-1">
          <p class="text-xs text-[#c0c7d2] uppercase font-semibold tracking-wide mb-2">Activities</p>
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-3 px-3 py-2.5 bg-[#f8fafb] border border-dashed border-[#c0c7d2] rounded-xl text-sm text-[#c0c7d2] select-none">
              <span class="material-symbols-outlined text-[18px]">add</span>
              <span>Activities coming soon — stay tuned!</span>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}
