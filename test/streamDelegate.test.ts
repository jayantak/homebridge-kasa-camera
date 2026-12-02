import { describe, it, expect } from 'vitest';
import { buildDirectStreamUrl, buildKasaAuthHeader } from '../src/streamDelegate.js';

describe('buildDirectStreamUrl', () => {
  it('builds the Kasa mixed-stream URL with video, audio and resolution parameters', () => {
    const url = buildDirectStreamUrl({
      ip: '10.0.0.16',
      kasaEmail: 'user@example.com',
      kasaPassword: 'mypassword',
    });
    expect(url).toBe(
      'https://10.0.0.16:19443/https/stream/mixed?video=h264&audio=g711&resolution=hd',
    );
  });

  it('does not expose account credentials in the URL', () => {
    const url = buildDirectStreamUrl({
      ip: '10.0.0.16',
      kasaEmail: 'user+tag@example.com',
      kasaPassword: 'p@ss:word/123',
    });
    expect(url).not.toContain('user');
    expect(url).not.toContain('p@ss');
    expect(url).not.toContain('@');
  });
});

describe('buildKasaAuthHeader', () => {
  it('base64-encodes the password before constructing Basic authentication', () => {
    const header = buildKasaAuthHeader({
      kasaEmail: 'user@example.com',
      kasaPassword: 'p@ss:word/123',
    });
    const encodedPassword = Buffer.from('p@ss:word/123', 'utf8').toString('base64');
    const expectedToken = Buffer.from(`user@example.com:${encodedPassword}`, 'utf8').toString('base64');
    expect(header).toBe(`Authorization: Basic ${expectedToken}\r\n`);
  });
});
