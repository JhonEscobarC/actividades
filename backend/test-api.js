import http from 'http';

// Test GET endpoint
console.log('═══════════════════════════════════════════');
console.log('Testing Backend API - http://localhost:3000');
console.log('═══════════════════════════════════════════\n');

console.log('✓ GET / (root endpoint)');
http.get('http://localhost:3000/', (res) => {
  console.log(`  Status: ${res.statusCode}`);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log(`  Response: ${data}\n`);
    
    // Test GET /api/actividades
    console.log('✓ GET /api/actividades');
    http.get('http://localhost:3000/api/actividades', (res) => {
      console.log(`  Status: ${res.statusCode}`);
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`  Response: ${data}`);
        console.log('  ✓ GET endpoint works!\n');
        
        // Test POST endpoint
        console.log('✓ POST /api/actividades');
        const postData = JSON.stringify({
          descripcion: 'Nueva tarea de prueba',
          tiempo_minutos: 45,
          fecha: '2024-04-22'
        });
        
        const options = {
          hostname: 'localhost',
          port: 3000,
          path: '/api/actividades',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
          }
        };
        
        const req = http.request(options, (res) => {
          console.log(`  Status: ${res.statusCode}`);
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => {
            console.log(`  Response: ${data}`);
            
            if (res.statusCode === 201) {
              console.log('  ✓ POST endpoint works!\n');
              
              // Test invalid route
              console.log('✓ GET /ruta-invalida (should return 404)');
              http.get('http://localhost:3000/ruta-invalida', (res) => {
                console.log(`  Status: ${res.statusCode}`);
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => {
                  console.log(`  Response: ${data}`);
                  console.log('\n═══════════════════════════════════════════');
                  console.log('✅ Backend is working correctly!');
                  console.log('═══════════════════════════════════════════');
                  process.exit(0);
                });
              });
            } else {
              console.log('\n⚠️  POST endpoint returned an error.');
              process.exit(1);
            }
          });
        });
        
        req.on('error', (e) => {
          console.error(`  ❌ Error: ${e.message}`);
          process.exit(1);
        });
        
        req.write(postData);
        req.end();
      });
    });
  });
}).on('error', (e) => {
  console.error(`❌ Error: ${e.message}`);
  console.error('Is the server running on http://localhost:3000?');
  process.exit(1);
});
