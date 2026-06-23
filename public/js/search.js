const input   = document.getElementById('search');
const results = document.getElementById('results');
const errorEl = document.getElementById('search-error');
const errorTxt = document.getElementById('search-error-text');

function render(list) {
  errorEl.hidden = true;
  if (!list.length) {
    errorTxt.textContent = 'No matching address. Try a suburb, postcode, or street name.';
    errorEl.hidden = false;
    results.innerHTML = '';
    return;
  }
  results.innerHTML = `<ul role="listbox" aria-label="Address suggestions" style="list-style:none;margin:4px 0 0;padding:4px;background:#fff;border-radius:8px;box-shadow:0 8px 24px rgba(16,42,67,.12),0 0 0 1px #D9E2EC;">
    ${list.map(l => `
      <li role="option">
        <a href="/result.html?id=${encodeURIComponent(l.id)}"
           style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:6px;text-decoration:none;color:#172B4D;font-size:15px;transition:background .1s;"
           onmouseover="this.style.background='#F5F8FC'" onmouseout="this.style.background=''">
          <span aria-hidden="true" style="display:flex;flex-shrink:0;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F6B7A" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
          </span>
          <span><strong>${l.address}</strong><br><span style="font-size:13px;color:#5F6B7A;">${l.suburb} ${l.state} ${l.postcode}</span></span>
        </a>
      </li>`).join('')}
  </ul>`;
}

async function run(q) {
  try { render(await API.searchLocations(q)); }
  catch {
    errorTxt.textContent = 'Something went wrong. Try again.';
    errorEl.hidden = false;
  }
}

let t;
input.addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => run(e.target.value), 150); });
run('');
