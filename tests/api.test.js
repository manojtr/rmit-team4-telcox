// Worked example tests for Tool 1. The Tester extends the skipped path matrix below.
const request = require('supertest');
const app = require('../server');

describe('Tool 1 — Locations (worked example)', () => {
  test('returns all ten addresses', async () => {
    const res = await request(app).get('/api/locations');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(10);
  });

  test('search narrows results by suburb', async () => {
    const res = await request(app).get('/api/locations?q=brunswick');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.every(l => /brunswick/i.test(l.suburb))).toBe(true);
  });

  test('unknown address returns a helpful 404', async () => {
    const res = await request(app).get('/api/locations/LOC-999');
    expect(res.status).toBe(404);
    expect(res.body.message).toBeTruthy();
  });

  test('known address includes coordinates for the map pin', async () => {
    const res = await request(app).get('/api/locations/LOC-001');
    expect(res.status).toBe(200);
    expect(typeof res.body.latitude).toBe('number');
    expect(typeof res.body.longitude).toBe('number');
  });
});

describe('Tool 2 — Technology endpoint (AC-05)', () => {
  test('known location returns technology object', async () => {
    const res = await request(app).get('/api/locations/LOC-001/technology');
    expect(res.status).toBe(200);
    expect(res.body.location_id).toBe('LOC-001');
    expect(typeof res.body.technology).toBe('string');
  });

  test('unknown location returns 404', async () => {
    const res = await request(app).get('/api/locations/LOC-999/technology');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeTruthy();
  });
});

describe('Tool 3 — Products endpoint (AC-05)', () => {
  test('known technology returns product list', async () => {
    const res = await request(app).get('/api/technology/FTTP/products');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('unknown technology returns 404', async () => {
    const res = await request(app).get('/api/technology/UNKNOWN/products');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeTruthy();
  });
});

describe('Tool 4 — Subscriber endpoint (AC-06)', () => {
  test('active location returns subscriber record', async () => {
    const res = await request(app).get('/api/locations/LOC-001/subscriber');
    expect(res.status).toBe(200);
    expect(res.body.location_id).toBe('LOC-001');
    expect(typeof res.body.upgrade_eligible).toBe('boolean');
  });

  test('non-active location returns 404 and no record', async () => {
    const res = await request(app).get('/api/locations/LOC-005/subscriber');
    expect(res.status).toBe(404);
    expect(res.body.location_id).toBeUndefined();
  });
});

describe('Tool 5 — Network endpoint (AC-06)', () => {
  test('active location returns network record with RAG status', async () => {
    const res = await request(app).get('/api/locations/LOC-001/network');
    expect(res.status).toBe(200);
    expect(res.body.location_id).toBe('LOC-001');
    expect(['green', 'amber', 'red']).toContain(res.body.network_status);
  });

  test('non-active location returns 404 and no record', async () => {
    const res = await request(app).get('/api/locations/LOC-005/network');
    expect(res.status).toBe(404);
    expect(res.body.location_id).toBeUndefined();
  });
});

describe('Tool 6 — Service endpoint (AC-06)', () => {
  test('active location returns service record with RAG status', async () => {
    const res = await request(app).get('/api/locations/LOC-001/service');
    expect(res.status).toBe(200);
    expect(res.body.location_id).toBe('LOC-001');
    expect(['green', 'amber', 'red']).toContain(res.body.service_health);
  });

  test('non-active location returns 404 and no record', async () => {
    const res = await request(app).get('/api/locations/LOC-005/service');
    expect(res.status).toBe(404);
    expect(res.body.location_id).toBeUndefined();
  });
});

describe('Tool 7 — Providers endpoint (AC-07)', () => {
  test('FTTP returns exactly 5 providers', async () => {
    const res = await request(app).get('/api/technology/FTTP/providers');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body).toHaveLength(5);
  });

  test('Fixed Wireless returns exactly 2 providers', async () => {
    const res = await request(app).get('/api/technology/Fixed%20Wireless/providers');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  test('unknown technology returns 404', async () => {
    const res = await request(app).get('/api/technology/UNKNOWN/providers');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeTruthy();
  });
});

// ---------------------------------------------------------------
// Path matrix — business rules verified (AC-06, AC-07, AC-08)
// ---------------------------------------------------------------
describe('Path matrix', () => {
  test('non-active location does not expose subscriber records', async () => {
    const res = await request(app).get('/api/locations/LOC-005/subscriber');
    expect(res.status).toBe(404);
    expect(res.body.location_id).toBeUndefined();
  });

  test('upgrade_eligible is false for LOC-001', async () => {
    const res = await request(app).get('/api/locations/LOC-001/subscriber');
    expect(res.status).toBe(200);
    expect(res.body.upgrade_eligible).toBe(false);
  });

  test('provider count matches Tool 7 for FTTP (expect 5)', async () => {
    const res = await request(app).get('/api/technology/FTTP/providers');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(5);
  });
});
