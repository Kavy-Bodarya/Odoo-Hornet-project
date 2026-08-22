import sys

def add_logout():
    with open('dashboard.html', 'r', encoding='utf-8') as f:
        content = f.read()

    # Add Logout to sidebar navigation
    sidebar_item = """
<li>
<a href="#" id="logout-sidebar-btn" class="flex items-center gap-4 p-3 text-on-surface-variant dark:text-outline-variant hover:bg-error-container hover:text-on-error-container transition-all rounded-xl scale-95 active:scale-90">
<span class="material-symbols-outlined" data-icon="logout">logout</span>
<span class="font-title-lg text-title-lg">Logout</span>
</a>
</li>
"""
    # Find the end of the navigation list
    content = content.replace('</ul>\n</nav>', sidebar_item + '</ul>\n</nav>')

    # Add logout to mobile header (next to notifications)
    mobile_btn = """
<button id="logout-mobile-btn" class="p-2 text-on-surface-variant hover:bg-error-container hover:text-on-error-container rounded-full transition-colors md:hidden">
<span class="material-symbols-outlined" data-icon="logout">logout</span>
</button>
"""
    content = content.replace('<div class="flex items-center gap-4">', '<div class="flex items-center gap-4">\n' + mobile_btn)

    # Add Supabase CDN and scripts before </body>
    scripts = """
<!-- Supabase JS Client via CDN -->
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="js/supabase.js"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
    const handleLogout = async (e) => {
        e.preventDefault();
        if (window.supabase) {
            await supabase.auth.signOut();
            window.location.href = 'index.html';
        }
    };
    const sidebarBtn = document.getElementById('logout-sidebar-btn');
    if (sidebarBtn) sidebarBtn.addEventListener('click', handleLogout);
    
    const mobileBtn = document.getElementById('logout-mobile-btn');
    if (mobileBtn) mobileBtn.addEventListener('click', handleLogout);
});
</script>
</body>
"""
    content = content.replace('</body>', scripts)

    with open('dashboard.html', 'w', encoding='utf-8') as f:
        f.write(content)

add_logout()
