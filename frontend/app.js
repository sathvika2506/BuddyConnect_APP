// BuddyConnect Frontend (vanilla JS SPA)
// Hash-based routing with blog posts and user features

(function () {
  const API_BASE = 'http://localhost:5000/api';
  
  const routes = {
    '/': renderHome,
    '/blog': renderBlog,
    '/create-post': renderCreatePost,
    '/users': renderUsers,
    '/add': renderAddUser,
  };

  const state = {
    users: [],
    blogPosts: [],
    theme: loadTheme(),
    testimonialTimer: null,
  };

  async function fetchUsers() {
    try {
      const res = await fetch(`${API_BASE}/users`);
      if (res.ok) {
        state.users = await res.json();
      }
    } catch (err) {
      console.error('Failed to fetch users:', err);
    }
  }

  async function fetchBlogPosts() {
    try {
      const res = await fetch(`${API_BASE}/blog`);
      if (res.ok) {
        state.blogPosts = await res.json();
      }
    } catch (err) {
      console.error('Failed to fetch blog posts:', err);
    }
  }

  function loadTheme() {
    try {
      return localStorage.getItem('bc_theme') || 'light';
    } catch (_) { return 'light'; }
  }

  function saveTheme(theme) {
    try { localStorage.setItem('bc_theme', theme); } catch (_) { }
  }

  function applyTheme() {
    const isDark = state.theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = isDark ? '☀️' : '🌙';
  }

  function navigateTo(path) {
    window.location.hash = `#${path}`;
  }

  function getPath() {
    const hash = window.location.hash || '#/';
    const path = hash.replace(/^#/, '');
    return path || '/';
  }

  function mount(content) {
    const root = document.getElementById('app-root');
    root.innerHTML = '';
    root.appendChild(content);
  }

  // ... existing render functions will be updated below ...

  function renderHome() {
    const section = document.createElement('section');
    section.className = 'section hero animate-in';
    const { stats, topInterest, interestCounts } = getStats(state.users);
    const interestCloud = Object.entries(interestCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([k]) => `<span class="tag">#${escapeHtml(k)}</span>`)
      .join('');
    section.innerHTML = `
      <div class="hero-card">
        <span class="pill">✨ Connecting Students</span>
        <h1>BuddyConnect</h1>
        <p>Connecting Students with Similar Interests. Discover peers at your college who share your passions, from study groups to weekend hikes.</p>
        <div class="cta-row">
          <button class="btn btn-primary" id="cta-explore">Explore Users</button>
          <a class="btn" href="#/blog">Read Blog</a>
          <a class="btn btn-accent" href="#/add">Add User</a>
        </div>
        <div class="spacer"></div>
        <div class="stats">
          <div class="stat">
            <h3>${stats.totalUsers}</h3>
            <div class="muted">Total Users</div>
          </div>
          <div class="stat">
            <h3>${stats.totalColleges}</h3>
            <div class="muted">Colleges</div>
          </div>
          <div class="stat">
            <h3>${stats.totalInterests}</h3>
            <div class="muted">Unique Interests</div>
          </div>
          <div class="stat">
            <h3>${escapeHtml(topInterest || '—')}</h3>
            <div class="muted">Top Interest</div>
          </div>
        </div>
      </div>
      <div class="hero-card">
        <h3 style="margin-top:0">Trending Interests</h3>
        <div class="row" style="margin-bottom:12px;">${interestCloud || '<span class="muted">No interests yet</span>'}</div>
        <h3>Recent Users</h3>
        <div class="grid" id="recent-users"></div>
        <div class="spacer"></div>
        <h3>What students say</h3>
        <div class="testimonials">
          <div class="testimonial" id="testimonial-a"></div>
          <div class="testimonial" id="testimonial-b"></div>
        </div>
      </div>
    `;

    section.querySelector('#cta-explore').addEventListener('click', () => navigateTo('/users'));

    // Recent users (up to 4)
    const recent = state.users.slice(0, 4);
    const recentGrid = section.querySelector('#recent-users');
    recent.forEach((u) => {
      const card = document.createElement('div');
      card.className = 'card mini-card';
      const name = u.username || u.name || 'User';
      const initials = getInitials(name);
      card.innerHTML = `
        <div class="avatar">${initials}</div>
        <div class="info">
          <strong>${escapeHtml(name)}</strong>
          <small>${escapeHtml(u.college)}</small>
        </div>
      `;
      recentGrid.appendChild(card);
    });

    // Testimonials
    const testimonials = [
      { quote: 'I found a study buddy for ML 101 in minutes. So helpful!', author: 'Ava J., Riverdale University' },
      { quote: 'The interest tags made it super easy to meet design folks.', author: 'Mia C., Summit Tech' },
      { quote: 'We formed a weekend hiking group. Best college memories!', author: 'Noah P., Bayview College' },
      { quote: 'Clean UI, fast, and fun to use. Love the vibe.', author: 'Liam G., Oakridge Institute' },
    ];
    const a = section.querySelector('#testimonial-a');
    const b = section.querySelector('#testimonial-b');
    let idx = 0;
    function renderTestimonial(target, item) {
      target.innerHTML = `<p style="margin:0 0 10px">“${escapeHtml(item.quote)}”</p><div class="muted">— ${escapeHtml(item.author)}</div>`;
    }
    renderTestimonial(a, testimonials[idx % testimonials.length]);
    renderTestimonial(b, testimonials[(idx + 1) % testimonials.length]);
    if (state.testimonialTimer) clearInterval(state.testimonialTimer);
    state.testimonialTimer = setInterval(() => {
      idx += 2;
      renderTestimonial(a, testimonials[idx % testimonials.length]);
      renderTestimonial(b, testimonials[(idx + 1) % testimonials.length]);
    }, 4000);

    mount(section);
  }



  function renderBlog() {
    const section = document.createElement('section');
    section.className = 'section animate-in';

    const header = document.createElement('div');
    header.className = 'row';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'center';
    header.style.marginBottom = '12px';
    header.innerHTML = `
      <h2 style="margin:0">Blog Posts</h2>
      <a class="btn btn-accent" href="#/create-post">Create Post</a>
    `;

    const grid = document.createElement('div');
    grid.className = 'grid';

    if (state.blogPosts.length === 0) {
      grid.innerHTML = '<div class="card empty-state">No blog posts yet. Be the first to share your travel experience!</div>';
    } else {
      state.blogPosts.forEach(post => {
        const card = createBlogCard(post);
        grid.appendChild(card);
      });
    }

    section.appendChild(header);
    section.appendChild(grid);
    mount(section);
  }

  function createBlogCard(post) {
    const card = document.createElement('div');
    card.className = 'card blog-card';
    const tags = (post.tags || []).map(t => `<span class="tag">#${escapeHtml(t)}</span>`).join('');
    card.innerHTML = `
      <div class="blog-header">
        <div class="avatar-small">${getInitials(post.username || 'User')}</div>
        <div class="blog-author">
          <strong>${escapeHtml(post.username || 'Anonymous')}</strong>
          <small class="muted">${escapeHtml(post.college || '')}</small>
        </div>
        <small class="muted" style="margin-left:auto">${new Date(post.created_at).toLocaleDateString()}</small>
      </div>
      <h3 style="margin:12px 0 8px">${escapeHtml(post.title)}</h3>
      <p style="color:var(--bc-text-muted); margin:0 0 12px">${escapeHtml(post.content.substring(0, 150))}${post.content.length > 150 ? '...' : ''}</p>
      ${post.place_name ? `<div class="muted" style="margin-bottom:8px"><strong>📍 ${escapeHtml(post.place_name)}</strong> ${post.place_location ? `- ${escapeHtml(post.place_location)}` : ''}</div>` : ''}
      <div class="blog-footer">
        <div class="row">${tags}</div>
        <div class="blog-actions">
          <button class="btn-icon like-btn" data-post-id="${post.id}">
            ❤️ <span>${post.like_count || 0}</span>
          </button>
          <button class="btn-icon">
            💬 <span>${post.comment_count || 0}</span>
          </button>
        </div>
      </div>
    `;

    card.querySelector('.like-btn').addEventListener('click', () => toggleLike(post.id));

    return card;
  }

  async function toggleLike(postId) {
    try {
      const res = await fetch(`${API_BASE}/blog/${postId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: 1 }), // Default user for likes
      });
      if (res.ok) {
        await fetchBlogPosts();
        renderBlog();
      }
    } catch (err) {
      console.error('Failed to toggle like:', err);
    }
  }

  function renderCreatePost() {
    const section = document.createElement('section');
    section.className = 'section animate-in';

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h2 style="margin-top:0">Create Blog Post</h2>
      <form class="form" id="post-form">
        <div class="field">
          <label class="label" for="username">Author Name</label>
          <input required id="username" type="text" placeholder="Your name" />
        </div>
        <div class="field">
          <label class="label" for="title">Title</label>
          <input required id="title" type="text" placeholder="Amazing travel experience..." />
        </div>
        <div class="field">
          <label class="label" for="content">Content</label>
          <textarea required id="content" rows="8" placeholder="Share your story about the place you visited..."></textarea>
        </div>
        <div class="field">
          <label class="label" for="place_name">Place Name</label>
          <input id="place_name" type="text" placeholder="e.g., Marina Beach" />
        </div>
        <div class="field">
          <label class="label" for="place_location">Location</label>
          <input id="place_location" type="text" placeholder="e.g., Chennai, India" />
        </div>
        <div class="field">
          <label class="label" for="tags">Tags</label>
          <input id="tags" type="text" placeholder="Comma-separated, e.g., beach, sunset, food" />
        </div>
        <div class="row">
          <button class="btn btn-primary" type="submit">Publish</button>
          <a class="btn" href="#/blog">Cancel</a>
        </div>
      </form>
    `;

    section.appendChild(card);
    mount(section);

    const form = document.getElementById('post-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const title = document.getElementById('title').value.trim();
      const content = document.getElementById('content').value.trim();
      const place_name = document.getElementById('place_name').value.trim();
      const place_location = document.getElementById('place_location').value.trim();
      const tags = document.getElementById('tags').value.split(',').map(s => s.trim()).filter(Boolean);

      try {
        const res = await fetch(`${API_BASE}/blog`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: 1, title, content, place_name, place_location, tags }), // Default user_id
        });

        if (res.ok) {
          navigateTo('/blog');
        } else {
          alert('Failed to create post');
        }
      } catch (err) {
        alert('Failed to connect to server');
      }
    });
  }

  function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'card animate-in';
    const interests = (user.interests || []).map((i) => `<span class="tag">${escapeHtml(i)}</span>`).join('');
    card.innerHTML = `
      <h3>${escapeHtml(user.username || user.name || 'User')}</h3>
      <div class="muted">${escapeHtml(user.email)}</div>
      <div class="muted">${escapeHtml(user.college)}</div>
      <div class="row" style="margin-top:8px">${interests || '<span class="muted">No interests listed</span>'}</div>
    `;
    return card;
  }

  function renderUsers() {
    const section = document.createElement('section');
    section.className = 'section animate-in';

    const header = document.createElement('div');
    header.className = 'row';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'center';
    header.style.marginBottom = '12px';
    header.innerHTML = `
      <h2 style="margin:0">Users</h2>
      <div class="row">
        <input id="search" type="text" placeholder="Search by name, college, interest" />
        <a class="btn btn-accent" href="#/add">Add User</a>
      </div>
    `;

    const grid = document.createElement('div');
    grid.className = 'grid';

    function render(list) {
      grid.innerHTML = '';
      if (!list.length) {
        const empty = document.createElement('div');
        empty.className = 'card empty-state';
        empty.textContent = 'No users match your search.';
        grid.appendChild(empty);
        return;
      }
      list.forEach((u) => grid.appendChild(createUserCard(u)));
    }

    const searchEl = header.querySelector('#search');
    searchEl.addEventListener('input', () => {
      const q = searchEl.value.toLowerCase().trim();
      const filtered = state.users.filter((u) => {
        const hay = [u.name, u.email, u.college, ...(u.interests || [])].join(' ').toLowerCase();
        return hay.includes(q);
      });
      render(filtered);
    });

    render(state.users);

    section.appendChild(header);
    section.appendChild(grid);
    mount(section);
  }

  function renderAddUser() {
    const section = document.createElement('section');
    section.className = 'section animate-in';

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h2 style="margin-top:0">Add User</h2>
      <form class="form" id="user-form">
        <div class="field">
          <label class="label" for="name">Name</label>
          <input required id="name" type="text" placeholder="e.g., Alex Rivera" />
        </div>
        <div class="field">
          <label class="label" for="email">Email</label>
          <input required id="email" type="email" placeholder="e.g., alex.rivera@example.edu" />
        </div>
        <div class="field">
          <label class="label" for="college">College</label>
          <input required id="college" type="text" placeholder="e.g., Northview University" />
        </div>
        <div class="field">
          <label class="label" for="interests">Interests</label>
          <input id="interests" type="text" placeholder="Comma-separated, e.g., AI, Music, Running" />
          <div class="helper">You can add multiple interests separated by commas.</div>
        </div>
        <div class="row">
          <button class="btn btn-primary" type="submit">Save</button>
          <a class="btn" href="#/users">Cancel</a>
        </div>
      </form>
    `;

    section.appendChild(card);
    mount(section);

    const form = document.getElementById('user-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const college = document.getElementById('college').value.trim();
      const interestsRaw = document.getElementById('interests').value.trim();
      const interests = interestsRaw
        ? interestsRaw.split(',').map((s) => s.trim()).filter(Boolean)
        : [];

      if (!name || !email || !college) {
        alert('Please fill in name, email, and college.');
        return;
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        college,
        interests,
      };
      state.users.unshift(newUser);
      saveUsers();
      navigateTo('/users');
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function getInitials(name) {
    const parts = String(name).trim().split(/\s+/);
    const first = parts[0] ? parts[0][0] : '';
    const last = parts[1] ? parts[1][0] : '';
    return (first + last).toUpperCase() || '🙂';
  }

  function getStats(users) {
    const totalUsers = users.length;
    const colleges = new Set();
    const interestCounts = {};
    users.forEach((u) => {
      if (u.college) colleges.add(u.college);
      (u.interests || []).forEach((i) => {
        const key = String(i).trim();
        if (!key) return;
        interestCounts[key] = (interestCounts[key] || 0) + 1;
      });
    });
    const totalColleges = colleges.size;
    const totalInterests = Object.keys(interestCounts).length;
    const topInterest = Object.entries(interestCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
    return { stats: { totalUsers, totalColleges, totalInterests }, topInterest, interestCounts };
  }

  async function onRoute() {
    const path = getPath();
    
    // Fetch data when needed
    if (path === '/blog' || path === '/') {
      await fetchBlogPosts();
    }
    if (path === '/users' || path === '/') {
      await fetchUsers();
    }
    
    const view = routes[path] || routes['/'];
    view();
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Theme init and toggle
  applyTheme();
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveTheme(state.theme);
      applyTheme();
    });
  }

  window.addEventListener('hashchange', onRoute);
  window.addEventListener('load', onRoute);
})();


