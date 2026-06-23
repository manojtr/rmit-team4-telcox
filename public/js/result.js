(async () => {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if (!id) { window.location.href = '/index.html'; return; }

  const addressEl = document.getElementById('address');
  const badgeEl   = document.getElementById('status-badge');
  const mapLabel  = document.getElementById('map-label');
  const mapCoords = document.getElementById('map-coords');
  const mapEl     = document.getElementById('map');
  const contentEl = document.getElementById('content');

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

  try {
    const loc = await API.getLocation(id);
    const fullAddr = `${loc.address}, ${loc.suburb} ${loc.state} ${loc.postcode}`;
    addressEl.textContent = fullAddr;
    document.title = `Telco X — ${loc.address}`;

    mapLabel.textContent = loc.address;
    mapCoords.textContent = `${Math.abs(loc.latitude).toFixed(4)}° ${loc.latitude < 0 ? 'S' : 'N'}, ${Math.abs(loc.longitude).toFixed(4)}° ${loc.longitude < 0 ? 'W' : 'E'}`;
    mapEl.setAttribute('aria-label', `Map showing pin at ${fullAddr}. Coordinates: ${loc.latitude}, ${loc.longitude}.`);

    if (loc.connection_status === 'active') {
      badgeEl.innerHTML = `<span class="tx-badge tx-badge--active">Active connection</span>`;
      await renderActive(id, loc, contentEl);
    } else {
      await renderNonActive(id, loc, contentEl);
    }
  } catch (e) {
    if (e.message === 'not_found') {
      addressEl.textContent = 'Address not found';
      contentEl.innerHTML = `<p class="tx-error">We could not find that address. <a href="/index.html">Search again</a>.</p>`;
    } else {
      contentEl.innerHTML = `<p class="tx-error">Something went wrong. Please try again.</p>`;
    }
  }

  async function renderActive(id, loc, el) {
    el.innerHTML = `<p class="tx-muted">Loading connection details…</p>`;
    try {
      const [sub, net, svc] = await Promise.allSettled([
        API.getSubscriber(id),
        API.getNetwork(id),
        API.getService(id),
      ]);

      const netStatus = net.status === 'fulfilled' ? net.value.network_status : null;
      let html = '';

      // RAG summary bar
      if (netStatus) {
        html += `<div class="${ragWrapClass(netStatus)}" style="margin-bottom:16px;">
          <span class="tx-rag ${ragClass(netStatus)}">${ragLabel(netStatus)} — network signal</span>
          <p style="margin:8px 0 0;font-size:14px;">
            ${netStatus === 'green' ? 'Your connection is performing well.' : netStatus === 'amber' ? 'Speeds may vary at peak times.' : 'Service may be unreliable. Contact your provider.'}
          </p>
        </div>`;
      }

      // Stat grid
      html += `<div class="tx-stat-grid" style="margin-bottom:20px;">`;
      if (sub.status === 'fulfilled') {
        const s = sub.value;
        html += `
          <div class="tx-stat"><div class="tx-stat__label">Current plan</div><div class="tx-stat__value">${s.current_product_name}</div></div>
          <div class="tx-stat"><div class="tx-stat__label">Connected since</div><div class="tx-stat__value">${s.connected_since}</div></div>`;
      }
      if (net.status === 'fulfilled') {
        const n = net.value;
        html += `
          <div class="tx-stat"><div class="tx-stat__label">Download sync</div><div class="tx-stat__value">${n.sync_down_mbps} Mbps</div></div>
          <div class="tx-stat"><div class="tx-stat__label">Upload sync</div><div class="tx-stat__value">${n.sync_up_mbps} Mbps</div></div>`;
      }
      if (svc.status === 'fulfilled') {
        const sv = svc.value;
        html += `
          <div class="tx-stat"><div class="tx-stat__label">Service health</div><div class="tx-stat__value"><span class="tx-rag ${ragClass(sv.service_health)}">${ragLabel(sv.service_health)}</span></div></div>
          <div class="tx-stat"><div class="tx-stat__label">Open tickets</div><div class="tx-stat__value">${sv.open_tickets}</div></div>`;
      }
      html += `</div>`;

      // Upgrade card
      if (sub.status === 'fulfilled' && sub.value.upgrade_eligible) {
        html += `<div style="background:#E4F5F5;border-radius:12px;box-shadow:0 0 0 1px rgba(0,127,125,.28);padding:16px 20px;margin-bottom:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <div style="font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#007F7D;margin-bottom:4px;">Upgrade available</div>
            <div style="font-size:15px;font-weight:600;color:#172B4D;">A faster plan is available at your address.</div>
          </div>
          <a class="tx-btn" href="/details.html?id=${encodeURIComponent(id)}&mode=providers" style="min-height:44px;font-size:14px;padding:0 20px;">View upgrade options</a>
        </div>`;
      }

      // CTA
      html += `<div style="margin-top:8px;">
        <a class="tx-btn" href="/details.html?id=${encodeURIComponent(id)}&mode=details">View full details</a>
      </div>`;

      el.innerHTML = html;
    } catch {
      el.innerHTML = `<p class="tx-error">Could not load connection details.</p>`;
    }
  }

  async function renderNonActive(id, loc, el) {
    el.innerHTML = `<p class="tx-muted">Loading available plans…</p>`;
    try {
      const techData = await API.getTechnology(id);
      const products = await API.getProducts(techData.technology);

      const statusLabel = loc.connection_status === 'previous' ? 'Previous service' : 'No prior service';
      let html = `
        <p class="tx-muted" style="margin:0 0 4px;">${statusLabel} at this address</p>
        <h2 style="margin:0 0 4px;">Available plans — ${techData.technology}</h2>
        <p class="tx-muted" style="margin:0 0 20px; font-size:14px;">Max line speed: ${techData.max_speed_mbps} Mbps</p>
        <div role="list" style="display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:12px; margin-bottom:24px;">`;

      for (const p of products) {
        html += `
          <div role="listitem" style="background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(16,42,67,.08),0 0 0 1px #D9E2EC;padding:20px;display:flex;flex-direction:column;gap:12px;">
            <div style="font-size:17px;font-weight:650;">${p.name}</div>
            <div style="display:flex;gap:20px;">
              <div><div style="font-size:12px;color:#5F6B7A;margin-bottom:2px;">Download</div><div style="font-size:20px;font-weight:700;">${p.down_mbps}<span style="font-size:12px;font-weight:400;margin-left:2px;">Mbps</span></div></div>
              <div><div style="font-size:12px;color:#5F6B7A;margin-bottom:2px;">Upload</div><div style="font-size:20px;font-weight:700;">${p.up_mbps}<span style="font-size:12px;font-weight:400;margin-left:2px;">Mbps</span></div></div>
            </div>
          </div>`;
      }

      html += `</div>
        <a class="tx-btn" href="/details.html?id=${encodeURIComponent(id)}&mode=providers">View all providers</a>`;

      el.innerHTML = html;
    } catch {
      el.innerHTML = `<p class="tx-error">Could not load available plans.</p>`;
    }
  }
})();
