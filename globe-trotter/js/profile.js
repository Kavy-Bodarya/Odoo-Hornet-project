/**
 * profile.js — Hornet Profile & Settings Page
 */

document.addEventListener('DOMContentLoaded', async () => {
  const session = await requireAuth();
  if (!session) return;
  setUserAvatar(session);
  setupLogout();
  setupMobileNav();
  setActiveNav('profile');
  await loadProfile(session);
  await loadStats(session.user.id);
  setupProfileForm(session);
  setupPasswordForm();
  setupDangerZone();
});

async function loadProfile(session) {
  const user = session.user;
  const email = user.email || '';
  const name = user.user_metadata?.full_name || email.split('@')[0];
  const initial = name.charAt(0).toUpperCase();

  // Header avatar
  document.getElementById('profile-avatar').textContent = initial;
  document.getElementById('profile-display-name').textContent = name;
  document.getElementById('profile-email').textContent = email;
  document.getElementById('profile-member-since').textContent = `Member since ${new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;

  // Pre-fill form fields from user_metadata
  document.getElementById('full-name').value = user.user_metadata?.full_name || '';
  document.getElementById('phone').value = user.user_metadata?.phone || '';
  const currencySelect = document.getElementById('currency');
  if (currencySelect) currencySelect.value = user.user_metadata?.currency || 'USD';
}

async function loadStats(userId) {
  try {
    const [{ data: trips }, { data: destinations }, { data: hotels }] = await Promise.all([
      supabaseClient.from('trips').select('id', { count: 'exact' }).eq('user_id', userId),
      supabaseClient.from('trip_destinations').select('id', { count: 'exact' }).eq('trip_id', userId).throwOnError(),
      supabaseClient.from('hotel_bookings').select('cost').eq('trip_id', userId).throwOnError(),
    ]).catch(() => [{ data: [] }, { data: [] }, { data: [] }]);

    // Re-query correctly: join through trips
    const { data: tripsData } = await supabaseClient
      .from('trips')
      .select('id, trip_destinations(count), hotel_bookings(cost)')
      .eq('user_id', userId);

    const totalTrips = tripsData?.length || 0;
    const totalCities = (tripsData || []).reduce((s, t) => s + (t.trip_destinations?.[0]?.count || 0), 0);
    const totalHotels = (tripsData || []).reduce((s, t) => s + (t.hotel_bookings?.length || 0), 0);
    const totalSpend  = (tripsData || []).reduce((s, t) => s + (t.hotel_bookings || []).reduce((a, h) => a + parseFloat(h.cost || 0), 0), 0);

    document.getElementById('stat-trips').textContent  = totalTrips;
    document.getElementById('stat-cities').textContent = totalCities;
    document.getElementById('stat-hotels').textContent = totalHotels;
    document.getElementById('stat-spend').textContent  = totalSpend > 0 ? `$${Math.round(totalSpend).toLocaleString()}` : '$0';
  } catch (e) {
    // Silently skip stats if not available
  }
}

function setupProfileForm(session) {
  const form = document.getElementById('profile-form');
  const btn  = document.getElementById('save-profile-btn');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fullName = document.getElementById('full-name').value.trim();
    const phone    = document.getElementById('phone').value.trim();
    const currency = document.getElementById('currency').value;

    btn.innerHTML = '<span class="material-symbols-outlined text-[18px] animate-spin inline-block">progress_activity</span> Saving...';
    btn.disabled = true;

    const { error } = await supabaseClient.auth.updateUser({
      data: { full_name: fullName, phone, currency }
    });

    if (error) {
      showToast('Failed to save: ' + error.message, 'error');
    } else {
      showToast('Profile updated successfully! ✓', 'success');
      // Update displayed name
      document.getElementById('profile-display-name').textContent = fullName || session.user.email.split('@')[0];
      document.getElementById('profile-avatar').textContent = (fullName || session.user.email).charAt(0).toUpperCase();
      document.querySelectorAll('[data-user-name]').forEach(el => el.textContent = (fullName || session.user.email).split('@')[0]);
      document.querySelectorAll('[data-user-avatar]').forEach(el => el.textContent = (fullName || session.user.email).charAt(0).toUpperCase());
    }

    btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">save</span> Save Changes';
    btn.disabled = false;
  });
}

function setupPasswordForm() {
  const form = document.getElementById('password-form');
  const btn  = document.getElementById('change-pwd-btn');
  const errEl = document.getElementById('pwd-error');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newPwd     = document.getElementById('new-password').value;
    const confirmPwd = document.getElementById('confirm-password').value;

    errEl.classList.add('hidden');

    if (newPwd.length < 8) {
      errEl.textContent = 'Password must be at least 8 characters.';
      errEl.classList.remove('hidden');
      return;
    }
    if (newPwd !== confirmPwd) {
      errEl.textContent = 'Passwords do not match.';
      errEl.classList.remove('hidden');
      return;
    }

    btn.innerHTML = '<span class="material-symbols-outlined text-[18px] animate-spin inline-block">progress_activity</span> Updating...';
    btn.disabled = true;

    const { error } = await supabaseClient.auth.updateUser({ password: newPwd });
    if (error) {
      showToast('Failed to update password: ' + error.message, 'error');
    } else {
      showToast('Password updated successfully! 🔒', 'success');
      form.reset();
    }

    btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">lock_reset</span> Update Password';
    btn.disabled = false;
  });
}

function setupDangerZone() {
  document.getElementById('delete-account-btn')?.addEventListener('click', () => {
    showToast('Please contact Hornet support to delete your account.', 'info');
  });
}
