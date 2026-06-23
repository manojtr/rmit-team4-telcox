// Telco X — service availability prototype (STARTER)
// Two endpoints are fully worked as examples. The rest are guided TODOs —
// connecting Tools 2–7 is the build challenge. Each TODO returns 501 with a hint.

const express = require('express');
const path = require('path');
const data = require('./lib/data');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================
// WORKED EXAMPLE — Tool 1 (Locations). Search + select + helpful error.
// ============================================================

// AC1: all ten addresses can be searched/selected. Optional ?q= filter.
app.get('/api/locations', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  const match = (l) => `${l.address} ${l.suburb} ${l.state} ${l.postcode}`.toLowerCase().includes(q);
  const results = q ? data.locations.filter(match) : data.locations;
  res.json(results.map(({ id, address, suburb, state, postcode }) =>
    ({ id, address, suburb, state, postcode })));
});

// AC2/AC3: select one address; unknown id returns a helpful error.
app.get('/api/locations/:id', (req, res) => {
  const location = data.getLocation(req.params.id);
  if (!location) {
    return res.status(404).json({
      error: 'Address not found',
      message: 'We could not find that address. Check the details and try again.'
    });
  }
  res.json(location); // includes coordinates for the map pin + connection_status
});

// ============================================================
// TODO — connect Tools 2–6 (build phase: 35–105 min)
// ============================================================

// Tool 2 — technology for a location (drives the valid product set).
app.get('/api/locations/:id/technology', (req, res) => {
  if (!data.getLocation(req.params.id)) {
    return res.status(404).json({ error: 'Location not found', message: 'No location found for that ID.' });
  }
  const tech = data.getTechnology(req.params.id);
  if (!tech) {
    return res.status(404).json({ error: 'Technology not found', message: 'No technology record for that location.' });
  }
  res.json(tech);
});

// Tool 3 — valid products for a technology (AC5).
app.get('/api/technology/:tech/products', (req, res) => {
  const tech = decodeURIComponent(req.params.tech);
  const products = data.getProductsForTechnology(tech);
  if (!products || products.length === 0) {
    return res.status(404).json({ error: 'Technology not found', message: `No products found for technology: ${tech}` });
  }
  res.json(products);
});

// Tool 4 — subscriber record. ACTIVE ONLY. Respect upgrade_eligible (AC-06).
app.get('/api/locations/:id/subscriber', (req, res) => {
  if (!data.isActive(req.params.id)) {
    return res.status(404).json({ error: 'Not found', message: 'No subscriber record for this address.' });
  }
  res.json(data.getSubscriber(req.params.id));
});

// Tool 5 — network record. ACTIVE ONLY. network_status is RAG (AC-06).
app.get('/api/locations/:id/network', (req, res) => {
  if (!data.isActive(req.params.id)) {
    return res.status(404).json({ error: 'Not found', message: 'No network record for this address.' });
  }
  res.json(data.getNetwork(req.params.id));
});

// Tool 6 — service record. ACTIVE ONLY. service_health is RAG (AC-06).
app.get('/api/locations/:id/service', (req, res) => {
  if (!data.isActive(req.params.id)) {
    return res.status(404).json({ error: 'Not found', message: 'No service record for this address.' });
  }
  res.json(data.getService(req.params.id));
});

// Tool 7 — providers for a technology. Count + names must match Tool 7 exactly (AC-07).
app.get('/api/technology/:tech/providers', (req, res) => {
  const tech = decodeURIComponent(req.params.tech);
  const providers = data.getProvidersForTechnology(tech);
  if (!providers || providers.length === 0) {
    return res.status(404).json({ error: 'Technology not found', message: `No providers found for technology: ${tech}` });
  }
  res.json(providers);
});

const PORT = process.env.PORT || 3001;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Telco X starter running on http://localhost:${PORT}`));
}
module.exports = app;
