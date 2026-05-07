const http = require('http');
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function testApi(name, url, options, expectedStatus = 200) {
  try {
    const start = Date.now();
    const res = await fetch(`http://127.0.0.1:5000${url}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers }
    });
    
    // Attempt to manually read JSON string safely
    const text = await res.text();
    let data = {};
    try { data = JSON.parse(text); } catch(e) {}
    
    const time = Date.now() - start;
    if (res.status === expectedStatus) {
      console.log(`✅ [PASS] ${name} (${time}ms) - Status ${res.status}`);
      return { success: true, data, res };
    } else {
      console.log(`❌ [FAIL] ${name} - Expected ${expectedStatus}, Got ${res.status}`);
      console.log(`   Response: ${text}`);
      return { success: false, data, res };
    }
  } catch (err) {
    console.log(`❌ [ERROR] ${name} - ${err.message}`);
    return { success: false };
  }
}

async function runQA() {
  console.log('--- STARTING QA STRICT API TEST FLOW ---');
  let token = '';
  
  // 1. AUTHENTICATION TEST
  console.log('\n🔒 1. AUTHENTICATION TEST');
  const timestamp = Date.now();
  const testUserEmail = `qa${timestamp}@tixzone.lk`;
  
  // Register
  const register = await testApi('Register Valid User', '/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name: 'QA Tester', email: testUserEmail, password: 'password123', role: 'user', phone: '+94770000000' })
  }, 201);
  
  // Login invalid
  await testApi('Login Invalid User', '/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: testUserEmail, password: 'wrongpassword' })
  }, 401);

  // Login valid
  const login = await testApi('Login Valid User', '/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: testUserEmail, password: 'password123' })
  });
  if (login.success) token = login.data.token;
  
  // 2. EVENTS FETCHING
  console.log('\n🎉 2. EVENTS API');
  const events = await testApi('Fetch Event List', '/api/events', { method: 'GET' });
  let eventId = '';
  if (events.success && events.data.length > 0) {
    eventId = events.data[0]._id;
  }

  // 3. BOOK TICKET
  console.log('\n🎟️ 3. TICKET BOOKING FLOW');
  await sleep(100);
  let ticketId = '';
  if (eventId) {
    const book = await testApi('Buy Ticket Simulation', '/api/tickets/purchase', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ eventId: eventId, ticketType: 'Standard', quantity: 1, totalPrice: 1000 })
    }, 201);
    if (book.success) ticketId = book.data._id;
  }
  
  // 4. MY TICKETS
  console.log('\n📄 4. MY TICKETS');
  await sleep(100);
  await testApi('Fetch My Tickets', '/api/tickets/my', {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` }
  });

  // 5. ORGANIZER DASHBOARD FLOW
  console.log('\n🧑💼 5. ORGANIZER / SCANNING FLOW');
  const orgLogin = await testApi('Login as Seeded Organizer', '/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'sahan@tixzone.lk', password: '123456' })
  });
  
  if (orgLogin.success) {
    const orgToken = orgLogin.data.token;
    await testApi('Fetch Sales Data', '/api/events/organizer/my-events', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${orgToken}` }
    });

    if (ticketId) {
      await testApi('Verify / Scan Valid QR (Ticket ID)', `/api/tickets/scan/${ticketId}`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${orgToken}` }
      });
      // Scan again should fail
      await testApi('Scan Same Ticket Again (Should Reject)', `/api/tickets/scan/${ticketId}`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${orgToken}` }
      }, 400);
    }
  }

  // 6. ADMIN DASHBOARD
  console.log('\n👨💻 6. ADMIN FLOW');
  const adminLogin = await testApi('Login as Admin', '/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'admin@tixzone.lk', password: '123456' })
  });
  if (adminLogin.success) {
    const adminToken = adminLogin.data.token;
    await testApi('Fetch System Users', '/api/admin/users', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    // System stats reporting
    await testApi('Fetch Admin Reports', '/api/admin/reports/sales', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
  }

  console.log('\n⚡ 7. SECURITY TEST');
  await testApi('Access User Route without Body Token', '/api/tickets/my', { method: 'GET' }, 401);
  await testApi('Access Admin Route with User Token', '/api/admin/users', {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` }
  }, 403);

  console.log('\n🚀 ALL INTEGRATION API TESTS EXECUTED.');
}

runQA();
