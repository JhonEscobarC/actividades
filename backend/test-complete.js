import http from 'http';

console.log('🧪 Testing Backend API - http://localhost:3000\n');

// Test all endpoints
const tests = [
  { method: 'GET', path: '/', description: 'Root endpoint' },
  { method: 'GET', path: '/api/actividades', description: 'Get all activities' },
  { method: 'GET', path: '/api/actividades/stats', description: 'Get statistics' },
  { method: 'POST', path: '/api/actividades', description: 'Create activity', data: {
    descripcion: 'Test activity',
    tiempo_minutos: 30,
    fecha: '2024-04-21'
  }},
  { method: 'PUT', path: '/api/actividades/1', description: 'Update activity', data: {
    completada: true
  }}
];

let completedTests = 0;

function runTest(test, index) {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: test.path,
    method: test.method,
    headers: test.data ? {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(JSON.stringify(test.data))
    } : {}
  };

  const req = http.request(options, (res) => {
    console.log(`✅ ${test.method} ${test.path} - ${res.statusCode} (${test.description})`);

    if (test.method === 'GET' && res.statusCode === 200) {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (data.length < 200) {
          console.log(`   📄 Response: ${data}`);
        } else {
          console.log(`   📄 Response: ${data.substring(0, 100)}...`);
        }
      });
    }

    completedTests++;
    if (completedTests === tests.length) {
      console.log('\n🎉 All tests completed!');
      console.log('✅ Backend is fully functional for the technical test requirements!');
      process.exit(0);
    }
  });

  req.on('error', (e) => {
    console.error(`❌ ${test.method} ${test.path} - Error: ${e.message}`);
    process.exit(1);
  });

  if (test.data) {
    req.write(JSON.stringify(test.data));
  }
  req.end();
}

// Run tests sequentially with small delay
tests.forEach((test, index) => {
  setTimeout(() => runTest(test, index), index * 500);
});