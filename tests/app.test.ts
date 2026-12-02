import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// ============================================================
// Tests for the add endpoint
// ============================================================
describe('GET /api/v1/add', () => {
  it('should return the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add?a=2&b=3');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/add?a=-5&b=-3');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -8 });
  });

  it('should return 400 if operands are missing', async () => {
    const resMissingB = await request.get('/api/v1/add?a=2');
    expect(resMissingB.statusCode).toEqual(400);
    expect(resMissingB.body).toEqual({ error: 'Invalid operands' });

    const resMissingBoth = await request.get('/api/v1/add');
    expect(resMissingBoth.statusCode).toEqual(400);
    expect(resMissingBoth.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/add?a=foo&b=2');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Tests for the subtract endpoint
// ============================================================
describe('GET /api/v1/subtract', () => {
  it('should return the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract?a=10&b=4');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 6 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/subtract?a=-5&b=-3');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -2 });
  });

  it('should return 400 if operands are missing', async () => {
    const resMissingA = await request.get('/api/v1/subtract?b=4');
    expect(resMissingA.statusCode).toEqual(400);
    expect(resMissingA.body).toEqual({ error: 'Invalid operands' });

    const resMissingBoth = await request.get('/api/v1/subtract');
    expect(resMissingBoth.statusCode).toEqual(400);
    expect(resMissingBoth.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/subtract?a=10&b=bar');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Tests for the multiply endpoint
// ============================================================
describe('GET /api/v1/multiply', () => {
  it('should return the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply?a=4&b=5');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 20 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/multiply?a=-4&b=5');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -20 });
  });

  it('should return 400 if operands are missing', async () => {
    const resMissingB = await request.get('/api/v1/multiply?a=4');
    expect(resMissingB.statusCode).toEqual(400);
    expect(resMissingB.body).toEqual({ error: 'Invalid operands' });

    const resMissingBoth = await request.get('/api/v1/multiply');
    expect(resMissingBoth.statusCode).toEqual(400);
    expect(resMissingBoth.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/multiply?a=abc&b=xyz');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Tests for the divide endpoint
// ============================================================
describe('GET /api/v1/divide', () => {
  it('should return the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide?a=20&b=4');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/divide?a=-20&b=4');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -5 });
  });

  it('should return 400 if operands are missing', async () => {
    const resMissingA = await request.get('/api/v1/divide?b=4');
    expect(resMissingA.statusCode).toEqual(400);
    expect(resMissingA.body).toEqual({ error: 'Invalid operands' });

    const resMissingBoth = await request.get('/api/v1/divide');
    expect(resMissingBoth.statusCode).toEqual(400);
    expect(resMissingBoth.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/divide?a=20&b=notanumber');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide?a=10&b=0');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });
});