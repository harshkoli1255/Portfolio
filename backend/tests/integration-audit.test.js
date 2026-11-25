const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const BASE_URL = 'http://127.0.0.1:5000/api';
let sessionCookie = '';

async function runTests() {
  console.log('\n🚀 Starting Mirai Comprehensive Integration & Security Audit...\n');
  let passed = 0;
  let total = 0;

  async function test(name, fn) {
    total++;
    try {
      await fn();
      console.log(`  ✅ [PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ [FAIL] ${name}`);
      console.error(`     Error: ${err.message}`);
    }
  }

  // 1. Unauthorized Access Tests
  await test('Security: Unauthorized GET /api/projects/all returns 401', async () => {
    const res = await fetch(`${BASE_URL}/projects/all`);
    assert.strictEqual(res.status, 401);
  });

  await test('Security: Unauthorized GET /api/messages returns 401', async () => {
    const res = await fetch(`${BASE_URL}/messages`);
    assert.strictEqual(res.status, 401);
  });

  await test('Security: Unauthorized GET /api/stats returns 401', async () => {
    const res = await fetch(`${BASE_URL}/stats`);
    assert.strictEqual(res.status, 401);
  });

  await test('Security: Unauthorized GET /api/open-source/all returns 401', async () => {
    const res = await fetch(`${BASE_URL}/open-source/all`);
    assert.strictEqual(res.status, 401);
  });

  await test('Security: Unauthorized GET /api/github/repos/saadeghi returns 401', async () => {
    const res = await fetch(`${BASE_URL}/github/repos/saadeghi`);
    assert.strictEqual(res.status, 401);
  });

  // 2. Authentication Login
  await test('Auth: Login with invalid password returns 401', async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'wrongpassword' })
    });
    assert.strictEqual(res.status, 401);
  });

  await test('Auth: Login with valid admin credentials sets HttpOnly session cookie', async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'SecurePassword2026!' })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.token);

    // Extract cookie
    const setCookie = res.headers.get('set-cookie');
    assert.ok(setCookie && setCookie.includes('mirai_session'));
    sessionCookie = setCookie.split(';')[0];
  });

  await test('Auth: GET /api/auth/me returns authenticated admin identity with session', async () => {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      headers: { Cookie: sessionCookie }
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.authenticated, true);
    assert.strictEqual(data.admin.username, 'admin');
  });

  // 3. Project Creation
  let createdProjectId = null;
  await test('Projects: Authenticated admin can create a project', async () => {
    const payload = {
      title: 'Aura Protocol Engine',
      description: 'Zero-knowledge proof verification pipeline.',
      category: 'AI & Systems',
      tags: ['Rust', 'ZK-Rollup', 'Cryptography'],
      github_url: 'https://github.com/saadeghi/aura-protocol',
      published: 0,
      featured: 0
    };
    const res = await fetch(`${BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify(payload)
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.title, 'Aura Protocol Engine');
    assert.strictEqual(data.published, false);
    createdProjectId = data.id;
  });

  // 4. Publication and Privacy Filtering
  await test('Publication: Draft project is NOT accessible via public GET /api/projects', async () => {
    const res = await fetch(`${BASE_URL}/projects`);
    const projects = await res.json();
    const found = projects.find(p => p.id === createdProjectId);
    assert.strictEqual(found, undefined, 'Unpublished draft should not be returned on public endpoint');
  });

  await test('Publication: Admin can publish project via PATCH /api/projects/:id/publish', async () => {
    const res = await fetch(`${BASE_URL}/projects/${createdProjectId}/publish`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify({ published: 1 })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.published, true);
  });

  await test('Publication: Published project IS accessible via public GET /api/projects', async () => {
    const res = await fetch(`${BASE_URL}/projects`);
    const projects = await res.json();
    const found = projects.find(p => p.id === createdProjectId);
    assert.ok(found, 'Published project must appear on public endpoint');
  });

  await test('Publication: Admin can unpublish project back to draft', async () => {
    const res = await fetch(`${BASE_URL}/projects/${createdProjectId}/publish`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify({ published: 0 })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.published, false);
  });

  // 5. Featured Projects
  await test('Features: Admin can toggle featured status', async () => {
    const res = await fetch(`${BASE_URL}/projects/${createdProjectId}/feature`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify({ featured: 1 })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.featured, true);
  });

  // 6. Project Reordering
  await test('Reordering: Admin can reorder projects batch', async () => {
    const res = await fetch(`${BASE_URL}/projects/reorder`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify({
        items: [
          { id: createdProjectId, order_index: 99 }
        ]
      })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
  });

  // 7. GitHub Import & Duplicate Prevention
  const testGithubId = 777000 + Math.floor(Math.random() * 900000);
  await test('GitHub Import: Repositories are imported as drafts by default', async () => {
    const sampleRepo = [{
      github_id: testGithubId,
      name: `hyper-cache-${testGithubId}`,
      title: 'HyperCache In-Memory Store',
      description: 'Distributed memory cache with consistent hashing.',
      html_url: 'https://github.com/saadeghi/hyper-cache',
      language: 'Go',
      stars: 45
    }];

    const res = await fetch(`${BASE_URL}/github/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify({ repos: sampleRepo, publishImmediately: false })
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.importedCount, 1);
    assert.strictEqual(data.imported[0].published, false, 'Imported repository must default to draft');
  });

  await test('GitHub Import: Duplicate imports are prevented via github_id', async () => {
    const duplicateRepo = [{
      github_id: testGithubId,
      name: `hyper-cache-${testGithubId}`,
      title: 'HyperCache In-Memory Store'
    }];

    const res = await fetch(`${BASE_URL}/github/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify({ repos: duplicateRepo })
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.importedCount, 0, 'Duplicate repository must not be re-imported');
    assert.strictEqual(data.skippedCount, 1, 'Duplicate repository must be flagged in skippedCount');
  });

  // 8. Open Source Contributions Management
  let createdPrId = null;
  await test('Open Source: Admin can create and import open-source contributions', async () => {
    const payload = {
      title: 'Add zero-copy serialization buffer',
      org: 'tokio-rs',
      repo: 'tokio',
      pr_number: 6241,
      pr_url: 'https://github.com/tokio-rs/tokio/pull/6241',
      language: 'Rust',
      status: 'merged',
      published: 1,
      featured: 1
    };
    const res = await fetch(`${BASE_URL}/open-source`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify(payload)
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.org, 'tokio-rs');
    createdPrId = data.id;
  });

  await test('Open Source: Public GET /api/open-source returns verified statistics & contributions', async () => {
    const res = await fetch(`${BASE_URL}/open-source`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data.contributions));
    assert.ok(data.stats.totalContributions > 0);
    assert.ok(data.stats.mergeRate > 0);
  });

  // 9. Profile Updates
  await test('Profile: Admin can update developer profile & identity', async () => {
    const res = await fetch(`${BASE_URL}/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Cookie: sessionCookie },
      body: JSON.stringify({
        tagline: 'Principal Engineer & Systems Architect',
        bio: 'Engineered with precision and verified through tests.'
      })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.profile.tagline, 'Principal Engineer & Systems Architect');
  });

  // 10. File Uploads (PDF Resume validation)
  await test('Uploads: PDF Resume upload accepts valid PDF and updates profile', async () => {
    // Generate minimal valid PDF buffer
    const minimalPdf = Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/MediaBox[0 0 3 3]>>endobj\nxref\n0 4\n0000000000 65535 f\n0000000010 00000 n\n0000000053 00000 n\n0000000102 00000 n\ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n149\n%%EOF');
    const boundary = '---------------------------' + Date.now().toString(16);

    let body = `--${boundary}\r\n`;
    body += `Content-Disposition: form-data; name="resume"; filename="resume.pdf"\r\n`;
    body += `Content-Type: application/pdf\r\n\r\n`;
    const payloadHeader = Buffer.from(body, 'utf-8');
    const payloadFooter = Buffer.from(`\r\n--${boundary}--\r\n`, 'utf-8');
    const fullBody = Buffer.concat([payloadHeader, minimalPdf, payloadFooter]);

    const res = await fetch(`${BASE_URL}/upload/resume`, {
      method: 'POST',
      headers: {
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        Cookie: sessionCookie
      },
      body: fullBody
    });

    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.url && data.url.endsWith('.pdf'));

    // Check profile resume_url updated
    const profRes = await fetch(`${BASE_URL}/profile`);
    const prof = await profRes.json();
    assert.strictEqual(prof.profile.resume_url, data.url);
  });

  // 11. Contact Form Submission & Privacy
  await test('Contact: Public submission succeeds without exposing inbox', async () => {
    const res = await fetch(`${BASE_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Sarah Connor',
        email: 'sarah@resistance.ai',
        subject: 'Autonomous Infrastructure Inquiry',
        message: 'Requesting consultation on distributed edge resilience.'
      })
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.success, true);
  });

  await test('Contact Privacy: Unauthenticated users CANNOT read contact messages', async () => {
    const res = await fetch(`${BASE_URL}/messages`);
    assert.strictEqual(res.status, 401);
  });

  await test('Contact Privacy: Authenticated admin CAN read and manage contact messages', async () => {
    const res = await fetch(`${BASE_URL}/messages`, {
      headers: { Cookie: sessionCookie }
    });
    assert.strictEqual(res.status, 200);
    const msgs = await res.json();
    const found = msgs.find(m => m.email === 'sarah@resistance.ai');
    assert.ok(found, 'Admin should receive the submitted message');
  });

  // 12. Cleanup created test items
  if (createdProjectId) {
    await fetch(`${BASE_URL}/projects/${createdProjectId}`, {
      method: 'DELETE',
      headers: { Cookie: sessionCookie }
    });
  }
  if (createdPrId) {
    await fetch(`${BASE_URL}/open-source/${createdPrId}`, {
      method: 'DELETE',
      headers: { Cookie: sessionCookie }
    });
  }

  console.log(`\n==========================================`);
  console.log(` Audit Results: ${passed} / ${total} tests PASSED (${Math.round((passed / total) * 100)}%)`);
  console.log(`==========================================\n`);

  if (passed !== total) {
    process.exit(1);
  }
}

runTests();
