let items = JSON.parse(localStorage.getItem('items') || JSON.stringify([
  {
    id: 'snip_001',
    title: 'React useEffect API Fetch',
    code: `useEffect(() => {\n  const fetchData = async () => {\n    try {\n      const response = await fetch('/api/users');\n      const data = await response.json();\n      setUsers(data);\n    } catch (error) {\n      console.error('Error:', error);\n    }\n  };\n  fetchData();\n}, []);`,
    language: 'javascript',
    tags: ['react', 'hooks', 'api', 'async'],
    complexity: 3,
    usageCount: 15,
    dateAdded: '2024-01-10',
    url: 'https://github.com/facebook/react',
    timeSaved: 38
  },
  {
    id: 'snip_002',
    title: 'Python FastAPI Auth Middleware',
    code: `@app.middleware("http")\nasync def add_auth_header(request: Request, call_next):\n    token = request.headers.get("Authorization")\n    if not token:\n        raise HTTPException(status_code=401, detail="Missing token")\n    response = await call_next(request)\n    return response`,
    language: 'python',
    tags: ['fastapi', 'auth', 'middleware'],
    complexity: 4,
    usageCount: 8,
    dateAdded: '2024-01-12',
    url: 'https://fastapi.tiangolo.com/tutorial/middleware/',
    timeSaved: 62
  },
  {
    id: 'snip_003',
    title: 'SQL Moving Average Calculation',
    code: `SELECT \n  date,\n  revenue,\n  AVG(revenue) OVER (\n    ORDER BY date \n    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n  ) as moving_avg\nFROM daily_sales\nWHERE date >= '2024-01-01';`,
    language: 'sql',
    tags: ['sql', 'analytics', 'window-functions'],
    complexity: 5,
    usageCount: 22,
    dateAdded: '2024-01-14',
    url: 'https://stackoverflow.com/questions/73884579/sql-moving-average',
    timeSaved: 85
  },
  {
    id: 'snip_004',
    title: 'TypeScript Generic API Response',
    code: `interface ApiResponse<T> {\n  data: T;\n  status: number;\n  message: string;\n  timestamp: Date;\n  meta?: {\n    page: number;\n    total: number;\n    perPage: number;\n  };\n}`,
    language: 'typescript',
    tags: ['typescript', 'generics', 'api'],
    complexity: 3,
    usageCount: 18,
    dateAdded: '2024-01-16',
    url: 'https://www.typescriptlang.org/docs/handbook/generics.html',
    timeSaved: 42
  },
  {
    id: 'snip_005',
    title: 'CSS Grid Auto-Fit Layout',
    code: `.grid-container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1.5rem;\n  padding: 2rem;\n}`,
    language: 'css',
    tags: ['css', 'grid', 'responsive'],
    complexity: 2,
    usageCount: 31,
    dateAdded: '2024-01-18',
    url: 'https://css-tricks.com/auto-sizing-columns-css-grid/',
    timeSaved: 25
  },
  {
    id: 'snip_006',
    title: 'Node.js JWT Verification',
    code: `const verifyToken = (req, res, next) => {\n  const authHeader = req.headers['authorization'];\n  const token = authHeader && authHeader.split(' ')[1];\n  \n  if (!token) return res.sendStatus(401);\n  \n  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {\n    if (err) return res.sendStatus(403);\n    req.user = user;\n    next();\n  });\n};`,
    language: 'javascript',
    tags: ['nodejs', 'jwt', 'auth', 'express'],
    complexity: 4,
    usageCount: 12,
    dateAdded: '2024-01-20',
    url: 'https://github.com/auth0/node-jsonwebtoken',
    timeSaved: 55
  }
]));

document.addEventListener('DOMContentLoaded', () => {
  renderItems();
  
  document.getElementById('snippetForm').addEventListener('submit', addSnippet);
  document.getElementById('settingsBtn').addEventListener('click', openSettings);
});

function renderItems() {
  const container = document.getElementById('snippetList');
  const emptyState = document.getElementById('emptyState');
  
  if (items.length === 0) {
    container.innerHTML = '';
    emptyState.style.display = 'flex';
    updateStats();
    return;
  }
  
  emptyState.style.display = 'none';
  container.innerHTML = '';
  
  items.forEach((item) => {
    const card = createSnippetCard(item);
    container.appendChild(card);
  });
  
  updateStats();
}

function createSnippetCard(item) {
  const div = document.createElement('div');
  div.className = 'snippet-item';
  div.id = `snippet-${item.id}`;
  
  const complexityDots = Array(5).fill(0).map((_, i) => 
    `<div class="complexity-dot ${i < item.complexity ? 'active' : ''}"></div>`
  ).join('');
  
  const tagsHtml = item.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
  
  div.innerHTML = `
    <div class="snippet-header">
      <div>
        <div class="snippet-title">${escapeHtml(item.title)}</div>
        <div class="snippet-meta">
          <span class="snippet-lang">${item.language}</span>
          <div class="snippet-complexity" title="Complexity: ${item.complexity}/5">
            ${complexityDots}
          </div>
          <span>Used ${item.usageCount} times</span>
        </div>
      </div>
    </div>
    <div class="snippet-tags">${tagsHtml}</div>
    <div class="snippet-code">${escapeHtml(item.code)}</div>
    <div class="snippet-actions">
      <button class="action-btn log" data-id="${item.id}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        Log Usage
      </button>
      <button class="action-btn copy" data-id="${item.id}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
        Copy
      </button>
      <button class="action-btn delete" data-id="${item.id}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
        Delete
      </button>
    </div>
  `;
  
  div.querySelector('.delete').addEventListener('click', () => deleteSnippet(item.id));
  div.querySelector('.copy').addEventListener('click', () => copySnippet(item));
  div.querySelector('.log').addEventListener('click', () => incrementUsage(item.id));
  
  return div;
}

function addSnippet(e) {
  e.preventDefault();
  
  const title = document.getElementById('titleInput').value;
  const code = document.getElementById('codeInput').value;
  const language = document.getElementById('langInput').value;
  const complexity = parseInt(document.getElementById('complexityInput').value);
  const tags = document.getElementById('tagsInput').value.split(',').map(t => t.trim()).filter(t => t);
  const url = document.getElementById('urlInput').value || window.location.href;
  
  const newItem = {
    id: 'snip_' + Date.now(),
    title,
    code,
    language,
    tags,
    complexity,
    usageCount: 0,
    dateAdded: new Date().toISOString().split('T')[0],
    url,
    timeSaved: 0
  };
  
  items.unshift(newItem);
  localStorage.setItem('items', JSON.stringify(items));
  
  document.getElementById('snippetForm').reset();
  renderItems();
  showToast('Snippet saved successfully!');
}

function deleteSnippet(id) {
  const element = document.getElementById(`snippet-${id}`);
  if (element) {
    element.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => {
      items = items.filter(item => item.id !== id);
      localStorage.setItem('items', JSON.stringify(items));
      renderItems();
      showToast('Snippet deleted');
    }, 300);
  }
}

function toggleSnippet(id) {
  const item = items.find(i => i.id === id);
  if (item) {
    item.expanded = !item.expanded;
    renderItems();
  }
}

function incrementUsage(id) {
  const item = items.find(i => i.id === id);
  if (item) {
    item.usageCount++;
    const saved = calculateTimeSaved(item.code, item.complexity);
    item.timeSaved += saved;
    localStorage.setItem('items', JSON.stringify(items));
    renderItems();
    showToast(`Logged! Saved ~${saved} mins this time`);
  }
}

function copySnippet(item) {
  navigator.clipboard.writeText(item.code).then(() => {
    showToast('Copied to clipboard!');
  });
}

function calculateTimeSaved(code, complexity) {
  const lines = code.split('\n').length;
  const baseTime = lines * 0.8;
  const multiplier = complexity * 0.7;
  return Math.round(baseTime * multiplier);
}

function updateStats() {
  const weeklyCount = items.reduce((sum, item) => sum + (item.usageCount || 0), 0);
  const totalMinutes = items.reduce((sum, item) => sum + (item.timeSaved || 0), 0);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  
  document.getElementById('weeklyCount').textContent = weeklyCount;
  document.getElementById('timeSaved').textContent = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

function openSettings() {
  showToast('Settings coming soon!');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}