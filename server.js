const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  // Set JSON headers for all responses
  res.setHeader('Content-Type', 'application/json');

  // Endpoint 1: Home / Info
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({ 
      message: "Hello from the smallest possible backend!",
      track: "Backend AI Engineering",
      assignment: "BE-01"
    }));
  } 
  // Endpoint 2: System Status
  else if (req.url === '/status' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({ 
      status: "healthy", 
      uptime: `${Math.round(process.uptime())} seconds`,
      timestamp: new Date().toISOString()
    }));
  } 
  // 404 Route for other paths
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Not Found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
