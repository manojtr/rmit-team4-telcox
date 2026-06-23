(async () => {
  const params  = new URLSearchParams(location.search);
  const id      = params.get('id');
  const mode    = params.get('mode');

  const titleEl   = document.getElementById('title');
  const contentEl = document.getElementById('content');

  document.getElementById('back').addEventListener('click', e => {
    e.preventDefault();
    history.back();
  });

  function ragClass(status) {
    const s = (status || '').toLowerCase();
    if (s === 'green') return 'tx-rag--green';
    if (s === 'amber') return 'tx-rag--amber';
    if (s === 'red')   return 'tx-rag--red';
    return '';
  }

  function ragLabel(status) {
    const s = (status || '').toLowerCase();
    if (s === 'green') return 'Healthy';
    if (s === 'amber') return 'Degraded';
    if (s === 'red')   return 'Fault';
    return status || 'Unknown';
  }

  function ragWrapClass(status) {
    const s = (status || '').toLowerCase();
    if (s === 'green') return 'tx-rag-wrap--green';
    if (s === 'amber') return 'tx-rag-wrap--amber';
    if (s === 'red')   return 'tx-rag-wrap--red';
    return '';
  }

  if (!id || !mode) { window.location.href = '/index.html'; return; }

  if (mode === 'details') {
    await renderDetails(id);
  } else if (mode === 'providers') {
    await renderProviders(id);
  } else {
    contentEl.innerHTML = `<p class="tx-error">Unknown mode. <a href="/index.html">Go home</a>.</p>`;
  }

  async function renderDetails(id) {
    titleEl.textContent = 'Connection Details';
    contentEl.innerHTML = `<p class="tx-muted">Loading…</p>`;
    try {
      const [loc, sub, net, svc] = await Promise.all([
        API.getLocation(id),
        API.getSubscriber(id),
        API.getNetwork(id),
        API.getService(id),
      ]);

      document.title = `Telco X — ${loc.address}`;
      let html = `<p class="tx-muted" style="margin:0 0 20px;">${loc.address}, ${loc.suburb} ${loc.state} ${loc.postcode}</p>`;

      // Network RAG summary
      html += `<div class="${ragWrapClass(net.network_status)}" style="margin-bottom:20px;">
        <span class="tx-rag ${ragClass(net.network_status)}">${ragLabel(net.network_status)} — network signal</span>
        <p style="font-size:14px;margin:8px 0 0;color:inherit;">
          ${net.network_status === 'green' ? 'Your connection is performing well. No action needed.'
            : net.network_status === 'amber' ? 'Speeds may drop at peak times. A wired connection can help.'
            : 'Service may be unreliable. Contact your provider to investigate.'}
        </p>
      </div>`;

      // Stat grid — subscriber + network
      html += `<div class="tx-stat-grid" style="margin-bottom:20px;">
        <div class="tx-stat"><div class="tx-stat__label">Current plan</div><div class="tx-stat__value">${sub.current_product_name}</div></div>
        <div class="tx-stat"><div class="tx-stat__label">Account</div><div class="tx-stat__value" style="font-size:15px;">${sub.account_ref}</div></div>
        <div class="tx-stat"><div class="tx-stat__label">Connected since</div><div class="tx-stat__value" style="font-size:15px;">${sub.connected_since}</div></div>
        <div class="tx-stat"><div class="tx-stat__label">Download sync</div><div class="tx-stat__value">${net.sync_down_mbps} Mbps</div></div>
        <div class="tx-stat"><div class="tx-stat__label">Upload sync</div><div class="tx-stat__value">${net.sync_up_mbps} Mbps</div></div>
        <div class="tx-stat"><div class="tx-stat__label">Latency</div><div class="tx-stat__value">${net.latency_ms} ms</div></div>
      </div>`;

      // Service health
      html += `<div class="${ragWrapClass(svc.service_health)}" style="margin-bottom:20px;">
        <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px;">Service Status</div>
        <span class="tx-rag ${ragClass(svc.service_health)}">${ragLabel(svc.service_health)}</span>
        <div style="display:flex;gap:24px;margin-top:12px;font-size:14px;">
          <div><span style="color:inherit;opacity:.7;">Open tickets</span><br><strong>${svc.open_tickets}</strong></div>
          <div><span style="color:inherit;opacity:.7;">Last appointment</span><br><strong>${svc.last_appointment || 'None'}</strong></div>
          <div><span style="color:inherit;opacity:.7;">Last outage</span><br><strong>${net.last_outage || 'None recorded'}</strong></div>
        </div>
      </div>`;

      // Upgrade card
      if (sub.upgrade_eligible) {
        html += `<div style="background:#E4F5F5;border-radius:12px;box-shadow:0 0 0 1px rgba(0,127,125,.28);padding:16px 20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;">
          <div>
            <div style="font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#007F7D;margin-bottom:4px;">Upgrade available</div>
            <div style="font-size:15px;font-weight:600;color:#172B4D;">A faster plan is available at your address.</div>
          </div>
          <a class="tx-btn" href="/details.html?id=${encodeURIComponent(id)}&mode=providers" style="min-height:44px;font-size:14px;padding:0 20px;">View options</a>
        </div>`;
      }

      contentEl.innerHTML = html;
    } catch (e) {
      contentEl.innerHTML = `<p class="tx-error">Could not load connection details. <a href="/index.html">Search again</a>.</p>`;
    }
  }

  async function renderProviders(id) {
    titleEl.textContent = 'Available Plans';
    contentEl.innerHTML = `<p class="tx-muted">Loading providers…</p>`;
    try {
      const [loc, techData] = await Promise.all([API.getLocation(id), API.getTechnology(id)]);
      const providers = await API.getProviders(techData.technology);

      document.title = `Telco X — Providers for ${techData.technology}`;
      let html = `
        <p class="tx-muted" style="margin:0 0 4px;">${loc.address}, ${loc.suburb} ${loc.state} ${loc.postcode}</p>
        <h2 style="margin:0 0 4px;">Providers for ${techData.technology}</h2>
        <p class="tx-muted" style="margin:0 0 24px;font-size:14px;">${providers.length} provider${providers.length !== 1 ? 's' : ''} available for this technology</p>
        <div style="display:flex;flex-direction:column;gap:8px;">`;

      for (const name of providers) {
        html += `
          <div class="tx-provider">
            <div style="display:flex;align-items:center;gap:14px;flex:1;min-width:0;">
              <div class="tx-provider__avatar" aria-hidden="true">${name.charAt(0)}</div>
              <div style="font-size:16px;font-weight:600;">${name}</div>
            </div>
          </div>`;
      }

      html += `</div>`;
      contentEl.innerHTML = html;
    } catch (e) {
      contentEl.innerHTML = `<p class="tx-error">Could not load providers. <a href="/index.html">Search again</a>.</p>`;
    }
  }
})();

// ── Modem Placement Assistant (CR-01 → CR-07) ────────────────
(() => {
  const MODEM_TIPS = {
    on_floor:    'Raise the modem onto a table or shelf to improve signal spread. Modems placed on the floor lose significant range.',
    in_cupboard: 'Move the modem into an open area — cupboards and enclosed spaces weaken Wi-Fi signal substantially.',
    near_kitchen:'Keep the modem away from microwaves and large appliances, which can cause interference on the 2.4 GHz band.',
    near_window: 'Move the modem closer to the centre of the home if possible — signals passing through exterior walls lose strength unnecessarily.',
    central_open:'Current placement looks reasonable. Focus on height and nearby obstructions rather than changing the location.',
  };
  const FLOOR_TIPS = {
    apartment:   'Place the modem as close to the middle of the apartment as your cable allows, away from bathrooms and utility rooms.',
    small_house: 'A central hallway or living area is usually the best location for even coverage throughout a small home.',
    large_house: 'Consider adding a mesh Wi-Fi extender — if any bedroom is more than 15 m from the modem, a single device rarely reaches reliably.',
    two_storey:  'Place the modem near the centre of the level where internet is used most. Signals travel sideways more easily than through floors.',
    long_narrow: 'Avoid placing the modem at one far end of the home — a central position in the longest axis will halve the maximum distance to any room.',
  };
  const GENERAL_TIPS = [
    'Position the modem vertically with its antennas pointing upright to maximise horizontal signal coverage.',
    'Keep the modem at least 1 m away from thick brick or concrete walls, large mirrors, and metal shelving.',
  ];

  function wireZone(zoneId, inputId, labelId) {
    const zone  = document.getElementById(zoneId);
    const input = document.getElementById(inputId);
    const label = document.getElementById(labelId);

    zone.addEventListener('click', () => input.click());
    zone.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') input.click(); });
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', e => {
      e.preventDefault(); zone.classList.remove('drag-over');
      if (e.dataTransfer.files[0]) apply(e.dataTransfer.files[0]);
    });
    input.addEventListener('change', () => { if (input.files[0]) apply(input.files[0]); });

    function apply(file) {
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        zone.innerHTML = `<img src="${url}" alt="Preview of ${file.name}" class="tx-upload-preview" />`;
      } else {
        label.innerHTML = `<div style="font-size:14px;font-weight:600;color:var(--tx-ink);">📄 ${file.name}</div>`;
      }
      checkReady();
    }
    return { hasFile: () => input.files && input.files.length > 0 };
  }

  const modemUpload = wireZone('modem-zone', 'modem-file-input', 'modem-upload-label');
  const floorUpload = wireZone('floor-zone',  'floor-file-input',  'floor-upload-label');

  const modemCond  = document.getElementById('modem-condition');
  const floorCond  = document.getElementById('floor-condition');
  const analyseBtn = document.getElementById('analyse-btn');
  const loadingEl  = document.getElementById('modem-loading');
  const resultsEl  = document.getElementById('modem-results');

  modemCond.addEventListener('change', checkReady);
  floorCond.addEventListener('change', checkReady);

  function checkReady() {
    const ready = modemUpload.hasFile() && floorUpload.hasFile() && modemCond.value && floorCond.value;
    analyseBtn.disabled = !ready;
    analyseBtn.style.opacity = ready ? '1' : '.45';
    analyseBtn.style.cursor  = ready ? 'pointer' : 'not-allowed';
  }

  analyseBtn.addEventListener('click', () => {
    analyseBtn.hidden = true;
    loadingEl.hidden  = false;
    resultsEl.hidden  = true;

    setTimeout(() => {
      loadingEl.hidden = false;
      const mCond = modemCond.value;
      const fCond = floorCond.value;
      const tips  = [MODEM_TIPS[mCond], FLOOR_TIPS[fCond], ...GENERAL_TIPS].filter(Boolean).slice(0, 5);

      document.getElementById('modem-results-subtitle').textContent =
        `Based on: ${modemCond.options[modemCond.selectedIndex].text} · ${floorCond.options[floorCond.selectedIndex].text}`;

      document.getElementById('tips-list').innerHTML = tips.map((tip, i) => `
        <div class="tx-tip">
          <div class="tx-tip__num" aria-hidden="true">${i + 1}</div>
          <p style="margin:0;font-size:15px;line-height:1.55;">${tip}</p>
        </div>`).join('');

      loadingEl.hidden = true;
      resultsEl.hidden = false;
      resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1600);
  });

  document.getElementById('modem-reset-btn').addEventListener('click', () => {
    analyseBtn.hidden = false;
    analyseBtn.disabled = true;
    analyseBtn.style.opacity = '.45';
    analyseBtn.style.cursor = 'not-allowed';
    resultsEl.hidden = true;
    loadingEl.hidden = true;

    // Reset upload zones
    ['modem-zone', 'floor-zone'].forEach((zoneId, i) => {
      const zone = document.getElementById(zoneId);
      const labelId = i === 0 ? 'modem-upload-label' : 'floor-upload-label';
      const placeholders = [
        { icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>', text: 'Click to upload modem photo', hint: 'JPG, PNG, HEIC supported' },
        { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>', text: 'Click to upload floorplan', hint: 'JPG, PNG supported' },
      ][i];
      zone.innerHTML = `
        <input type="file" id="${i === 0 ? 'modem' : 'floor'}-file-input" accept="image/*" />
        <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color:var(--tx-muted);">${placeholders.icon}</svg>
        <div id="${labelId}">
          <div style="font-size:14px;font-weight:600;color:var(--tx-ink);">${placeholders.text}</div>
          <div class="tx-muted" style="font-size:12px;margin-top:2px;">${placeholders.hint}</div>
        </div>`;
    });

    modemCond.value = '';
    floorCond.value = '';

    // Re-wire new inputs after DOM reset
    const newModem = wireZone('modem-zone', 'modem-file-input', 'modem-upload-label');
    const newFloor = wireZone('floor-zone',  'floor-file-input',  'floor-upload-label');
    Object.assign(modemUpload, newModem);
    Object.assign(floorUpload, newFloor);
  });
})();
