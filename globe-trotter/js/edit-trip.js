/**
 * edit-trip.js
 * Hornet — Edit Trip Module
 * Handles: fetching existing details, auth guard, dynamic additions/removals, validation, Supabase update
 */

let destCounter = 0;
let hotelCounter = 0;
let tripId = '';

// ─── Auth Guard & Init ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  tripId = new URLSearchParams(window.location.search).get('id');
  if (!tripId) { window.location.href = 'trips.html'; return; }

  const session = await requireAuth();
  if (!session) return;

  setUserAvatar(session);
  setupLogout();
  setupMobileNav();
  setActiveNav('trips');

  // Wire up dynamic buttons
  document.getElementById('add-destination-btn').addEventListener('click', () => addDestination());
  document.getElementById('add-hotel-btn').addEventListener('click', () => addHotel());
  document.getElementById('edit-trip-form').addEventListener('submit', handleSubmit);

  // Load trip details from Supabase
  await loadTripDetails();
});


// ─── Fetch and Populate Existing Details ──────────────────────────────────────
async function loadTripDetails() {
  try {
    // 1. Fetch main trip details
    const { data: trip, error: tripErr } = await supabaseClient
      .from('trips')
      .select('*')
      .eq('id', tripId)
      .single();

    if (tripErr) throw tripErr;
    if (!trip) throw new Error('Trip not found.');

    document.getElementById('traveler_name').value = trip.traveler_name || '';
    document.getElementById('traveler_email').value = trip.traveler_email || '';
    document.getElementById('traveler_mobile').value = trip.traveler_mobile || '';
    document.getElementById('trip_name').value = trip.trip_name || '';
    document.getElementById('description').value = trip.description || '';
    document.getElementById('start_date').value = trip.start_date || '';
    document.getElementById('end_date').value = trip.end_date || '';
    document.getElementById('num_travelers').value = trip.num_travelers || 1;

    // 2. Fetch and populate destinations
    const { data: destinations, error: destErr } = await supabaseClient
      .from('trip_destinations')
      .select('*')
      .eq('trip_id', tripId)
      .order('display_order', { ascending: true });

    if (destErr) throw destErr;

    if (destinations && destinations.length > 0) {
      destinations.forEach(d => {
        addDestination({
          city_name: d.city_name,
          country: d.country,
          arrival_date: d.arrival_date,
          departure_date: d.departure_date
        });
      });
    }

    // 3. Fetch and populate hotels
    const { data: hotels, error: hotelErr } = await supabaseClient
      .from('hotel_bookings')
      .select('*')
      .eq('trip_id', tripId);

    if (hotelErr) throw hotelErr;

    if (hotels && hotels.length > 0) {
      hotels.forEach(h => {
        addHotel({
          hotel_name: h.hotel_name,
          city: h.city,
          check_in_date: h.check_in_date,
          check_out_date: h.check_out_date,
          booking_reference: h.booking_reference,
          cost: h.cost
        });
      });
    }

  } catch (err) {
    console.error('[edit-trip] Error loading details:', err);
    showToast('Failed to load trip details. Returning to dashboard...', 'error');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 2000);
  }
}

// ─── Toast Notification ───────────────────────────────────────────────────────
function showToast(message, type = 'success') {
  const configs = {
    success: { bg: '#e6ffec', border: '#006740', color: '#002111', icon: 'check_circle' },
    error:   { bg: '#ffdad6', border: '#ba1a1a', color: '#93000a', icon: 'error'        },
    info:    { bg: '#cfe5ff', border: '#005e97', color: '#001d34', icon: 'info'         },
  };
  const c = configs[type] || configs.info;
  const container = document.getElementById('toast-container');

  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto toast-enter';
  toast.style.cssText = `
    display:flex; align-items:center; gap:10px;
    padding:12px 14px; border-radius:12px;
    background:${c.bg}; border:1.5px solid ${c.border}; color:${c.color};
    box-shadow:0 4px 20px rgba(0,0,0,.12); font-size:0.875rem; font-weight:500;
  `;
  toast.innerHTML = `
    <span class="material-symbols-outlined" style="font-size:20px;font-variation-settings:'FILL' 1;color:${c.border}">${c.icon}</span>
    <span style="flex:1">${message}</span>
    <button type="button" onclick="this.parentElement.remove()" style="opacity:.5;cursor:pointer;background:none;border:none;color:inherit;font-size:18px;line-height:1;padding:0">&times;</button>
  `;
  container.appendChild(toast);

  // Auto-remove after 4 seconds
  setTimeout(() => {
    toast.classList.replace('toast-enter', 'toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ─── Add / Remove Destination ─────────────────────────────────────────────────
function addDestination(values = {}) {
  const idx = destCounter++;
  const list = document.getElementById('destinations-list');
  document.getElementById('destinations-empty').classList.add('hidden');

  const num = list.children.length + 1;
  const item = document.createElement('div');
  item.id = `dest-${idx}`;
  item.className = 'item-enter';
  item.style.cssText = 'background:#f2f4f5; border:1.5px solid #c0c7d2; border-radius:0.75rem; padding:1.25rem; margin-top: 0.75rem;';
  item.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">
      <div style="display:flex;align-items:center;gap:8px">
        <div class="dest-badge" style="width:28px;height:28px;border-radius:50%;background:#006740;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">${num}</div>
        <span class="dest-label" style="font-weight:600;font-size:0.875rem;color:#191c1d">Destination ${num}</span>
      </div>
      <button type="button" onclick="removeDestination('dest-${idx}')"
        style="display:flex;align-items:center;gap:4px;padding:5px 10px;font-size:12px;color:#ba1a1a;border:1.5px solid rgba(186,26,26,.3);border-radius:8px;background:none;cursor:pointer;transition:background .15s"
        onmouseover="this.style.background='#ffdad6'" onmouseout="this.style.background='none'">
        <span class="material-symbols-outlined" style="font-size:16px">delete</span> Remove
      </button>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="form-label">City Name <span style="color:#ba1a1a">*</span></label>
        <input type="text" name="dest_city_${idx}" placeholder="e.g. Paris" class="input-field" value="${values.city_name || ''}" required/>
      </div>
      <div>
        <label class="form-label">Country</label>
        <input type="text" name="dest_country_${idx}" placeholder="e.g. France" class="input-field" value="${values.country || ''}"/>
      </div>
      <div>
        <label class="form-label">Arrival Date</label>
        <input type="date" name="dest_arrival_${idx}" class="input-field" value="${values.arrival_date || ''}"/>
      </div>
      <div>
        <label class="form-label">Departure Date</label>
        <input type="date" name="dest_departure_${idx}" class="input-field" value="${values.departure_date || ''}"/>
      </div>
    </div>
  `;
  list.appendChild(item);
  renumberList('destinations-list', '.dest-badge', '.dest-label', 'Destination');
}

function removeDestination(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('item-exit');
  setTimeout(() => {
    el.remove();
    renumberList('destinations-list', '.dest-badge', '.dest-label', 'Destination');
    if (!document.getElementById('destinations-list').children.length) {
      document.getElementById('destinations-empty').classList.remove('hidden');
    }
  }, 220);
}

// ─── Add / Remove Hotel ───────────────────────────────────────────────────────
function addHotel(values = {}) {
  const idx = hotelCounter++;
  const list = document.getElementById('hotels-list');
  document.getElementById('hotels-empty').classList.add('hidden');

  const num = list.children.length + 1;
  const item = document.createElement('div');
  item.id = `hotel-${idx}`;
  item.className = 'item-enter';
  item.style.cssText = 'background:#f2f4f5; border:1.5px solid #c0c7d2; border-radius:0.75rem; padding:1.25rem; margin-top: 0.75rem;';
  item.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">
      <div style="display:flex;align-items:center;gap:8px">
        <div class="hotel-badge" style="width:28px;height:28px;border-radius:50%;background:#005e97;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">${num}</div>
        <span class="hotel-label" style="font-weight:600;font-size:0.875rem;color:#191c1d">Hotel ${num}</span>
      </div>
      <button type="button" onclick="removeHotel('hotel-${idx}')"
        style="display:flex;align-items:center;gap:4px;padding:5px 10px;font-size:12px;color:#ba1a1a;border:1.5px solid rgba(186,26,26,.3);border-radius:8px;background:none;cursor:pointer;transition:background .15s"
        onmouseover="this.style.background='#ffdad6'" onmouseout="this.style.background='none'">
        <span class="material-symbols-outlined" style="font-size:16px">delete</span> Remove
      </button>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="form-label">Hotel Name <span style="color:#ba1a1a">*</span></label>
        <input type="text" name="hotel_name_${idx}" placeholder="e.g. The Grand Hotel" class="input-field" value="${values.hotel_name || ''}" required/>
      </div>
      <div>
        <label class="form-label">City</label>
        <input type="text" name="hotel_city_${idx}" placeholder="e.g. Paris" class="input-field" value="${values.city || ''}"/>
      </div>
      <div>
        <label class="form-label">Check-In Date</label>
        <input type="date" name="hotel_checkin_${idx}" class="input-field" value="${values.check_in_date || ''}"/>
      </div>
      <div>
        <label class="form-label">Check-Out Date</label>
        <input type="date" name="hotel_checkout_${idx}" class="input-field" value="${values.check_out_date || ''}"/>
      </div>
      <div>
        <label class="form-label">Booking Reference</label>
        <input type="text" name="hotel_ref_${idx}" placeholder="e.g. BK-2026-PARIS" class="input-field" value="${values.booking_reference || ''}"/>
      </div>
      <div>
        <label class="form-label">Cost (USD)</label>
        <div style="position:relative">
          <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#707882;font-size:14px">$</span>
          <input type="number" name="hotel_cost_${idx}" placeholder="0.00" step="0.01" min="0"
            class="input-field" style="padding-left:1.75rem" value="${values.cost || ''}"/>
        </div>
      </div>
    </div>
  `;
  list.appendChild(item);
}

function removeHotel(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('item-exit');
  setTimeout(() => {
    el.remove();
    renumberList('hotels-list', '.hotel-badge', '.hotel-label', 'Hotel');
    if (!document.getElementById('hotels-list').children.length) {
      document.getElementById('hotels-empty').classList.remove('hidden');
    }
  }, 220);
}

// ─── Renumber Badges After Remove ─────────────────────────────────────────────
function renumberList(listId, badgeSelector, labelSelector, prefix) {
  const items = document.getElementById(listId).children;
  Array.from(items).forEach((item, i) => {
    const badge = item.querySelector(badgeSelector);
    const label = item.querySelector(labelSelector);
    if (badge) badge.textContent = i + 1;
    if (label) label.textContent = `${prefix} ${i + 1}`;
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function setError(fieldId, errId, hasError) {
  const field = document.getElementById(fieldId);
  const err   = document.getElementById(errId);
  if (field) field.classList.toggle('has-error', hasError);
  if (err)   err.classList.toggle('show', hasError);
}

// ─── Form Validation ──────────────────────────────────────────────────────────
function validate(data) {
  let ok = true;

  const nameOk = data.traveler_name.length > 0;
  setError('traveler_name', 'err-traveler_name', !nameOk);
  if (!nameOk) ok = false;

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.traveler_email);
  setError('traveler_email', 'err-traveler_email', !emailOk);
  if (!emailOk) ok = false;

  const tripOk = data.trip_name.length > 0;
  setError('trip_name', 'err-trip_name', !tripOk);
  if (!tripOk) ok = false;

  const startOk = data.start_date !== '';
  setError('start_date', 'err-start_date', !startOk);
  if (!startOk) ok = false;

  const endOk = data.end_date !== '' &&
    (!data.start_date || new Date(data.end_date) >= new Date(data.start_date));
  setError('end_date', 'err-end_date', !endOk);
  if (!endOk) ok = false;

  const travelersOk = !isNaN(data.num_travelers) && data.num_travelers >= 1;
  setError('num_travelers', 'err-num_travelers', !travelersOk);
  if (!travelersOk) ok = false;

  // Validate dynamic destinations
  const destItems = Array.from(document.getElementById('destinations-list').children);
  destItems.forEach(item => {
    const cityInput = item.querySelector('input[name^="dest_city_"]');
    if (cityInput && cityInput.value.trim() === '') {
      cityInput.classList.add('has-error');
      ok = false;
    } else if (cityInput) {
      cityInput.classList.remove('has-error');
    }
  });

  // Validate dynamic hotels
  const hotelItems = Array.from(document.getElementById('hotels-list').children);
  hotelItems.forEach(item => {
    const nameInput = item.querySelector('input[name^="hotel_name_"]');
    if (nameInput && nameInput.value.trim() === '') {
      nameInput.classList.add('has-error');
      ok = false;
    } else if (nameInput) {
      nameInput.classList.remove('has-error');
    }
  });

  return ok;
}

// ─── Loading State ────────────────────────────────────────────────────────────
function setLoading(isLoading) {
  const btn     = document.getElementById('submit-btn');
  const spinner = document.getElementById('submit-spinner');
  const icon    = document.getElementById('submit-icon');
  const text    = document.getElementById('submit-text');

  btn.disabled = isLoading;
  spinner.classList.toggle('hidden', !isLoading);
  icon.classList.toggle('hidden', isLoading);
  text.textContent = isLoading ? 'Saving Changes...' : 'Update Trip';
}

// ─── Submit Handler ───────────────────────────────────────────────────────────
async function handleSubmit(e) {
  e.preventDefault();

  const formData = {
    traveler_name:   val('traveler_name'),
    traveler_email:  val('traveler_email'),
    traveler_mobile: val('traveler_mobile'),
    trip_name:       val('trip_name'),
    description:     val('description'),
    start_date:      val('start_date'),
    end_date:        val('end_date'),
    num_travelers:   parseInt(val('num_travelers') || 1, 10),
  };

  // 1. Validate
  if (!validate(formData)) {
    showToast('Please fill out all required fields correctly.', 'error');
    document.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  setLoading(true);

  try {
    // 2. Confirm session
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) throw new Error('Session expired. Please log in again.');

    // 3. Update main trip details
    const { error: tripErr } = await supabaseClient
      .from('trips')
      .update({
        trip_name:       formData.trip_name,
        description:     formData.description || null,
        start_date:      formData.start_date,
        end_date:        formData.end_date,
        traveler_name:   formData.traveler_name,
        traveler_email:  formData.traveler_email,
        traveler_mobile: formData.traveler_mobile || null,
        num_travelers:   formData.num_travelers,
      })
      .eq('id', tripId);

    if (tripErr) throw tripErr;

    // 4. Delete existing destinations (we re-insert them)
    const { error: delDestErr } = await supabaseClient
      .from('trip_destinations')
      .delete()
      .eq('trip_id', tripId);

    if (delDestErr) throw delDestErr;

    // 5. Delete existing hotel bookings
    const { error: delHotelErr } = await supabaseClient
      .from('hotel_bookings')
      .delete()
      .eq('trip_id', tripId);

    if (delHotelErr) throw delHotelErr;

    // 6. Batch insert destinations
    const destItems = Array.from(document.getElementById('destinations-list').children);
    if (destItems.length > 0) {
      const destinations = destItems.map((item, i) => ({
        trip_id:        tripId,
        city_name:      (item.querySelector('input[name^="dest_city_"]')?.value?.trim()) || '',
        country:        (item.querySelector('input[name^="dest_country_"]')?.value?.trim()) || null,
        arrival_date:   item.querySelector('input[name^="dest_arrival_"]')?.value   || null,
        departure_date: item.querySelector('input[name^="dest_departure_"]')?.value || null,
        display_order:  i,
      })).filter(d => d.city_name !== '');

      if (destinations.length > 0) {
        const { error: destErr } = await supabaseClient.from('trip_destinations').insert(destinations);
        if (destErr) throw destErr;
      }
    }

    // 7. Batch insert hotel bookings
    const hotelItems = Array.from(document.getElementById('hotels-list').children);
    if (hotelItems.length > 0) {
      const hotels = hotelItems.map(item => {
        const costRaw = item.querySelector('input[name^="hotel_cost_"]')?.value;
        return {
          trip_id:           tripId,
          hotel_name:        (item.querySelector('input[name^="hotel_name_"]')?.value?.trim()) || '',
          city:              (item.querySelector('input[name^="hotel_city_"]')?.value?.trim()) || null,
          check_in_date:     item.querySelector('input[name^="hotel_checkin_"]')?.value  || null,
          check_out_date:    item.querySelector('input[name^="hotel_checkout_"]')?.value || null,
          booking_reference: (item.querySelector('input[name^="hotel_ref_"]')?.value?.trim()) || null,
          cost:              costRaw ? parseFloat(costRaw) : null,
        };
      }).filter(h => h.hotel_name !== '');

      if (hotels.length > 0) {
        const { error: hotelErr } = await supabaseClient.from('hotel_bookings').insert(hotels);
        if (hotelErr) throw hotelErr;
      }
    }

    // 8. Success
    showToast('Trip updated successfully! Redirecting...', 'success');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 2000);

  } catch (err) {
    console.error('[edit-trip] Submit error:', err);
    showToast(err.message || 'Something went wrong. Please try again.', 'error');
    setLoading(false);
  }
}
