const http = require('http');

const server = http.createServer((req, res) => {
  let body = [];
  req.on('error', (err) => {
    console.error(err);
    res.statusCode = 400;
    res.end('Error processing request');
  }).on('data', (chunk) => {
    body.push(chunk);
  }).on('end', () => {
    try {
      const requestBody = Buffer.concat(body).toString();
      let parsedBody;
      try {
        // Attempt to parse as JSON if Content-Type suggests it or if it looks like JSON
        if (req.headers['content-type'] && req.headers['content-type'].includes('application/json') || (requestBody.startsWith('{') && requestBody.endsWith('}')) || (requestBody.startsWith('[') && requestBody.endsWith(']'))) {
          parsedBody = JSON.parse(requestBody);
        } else {
          parsedBody = requestBody; // Keep as string if not JSON
        }
      } catch (e) {
        // If JSON parsing fails, keep the original body string
        parsedBody = requestBody;
      }

      const responsePayload = {
        headers: req.headers,
        body: parsedBody,
        url: req.url,
        method: req.method
      };

      res.setHeader('Content-Type', 'application/json');
      res.statusCode = 200;
      res.end(JSON.stringify(responsePayload, null, 2));
    } catch (e) {
      console.error("Error preparing response:", e);
      res.statusCode = 500;
      res.end('Internal Server Error');
    }
  });
});

const PORT = process.env.PORT || 1876;
server.listen(PORT, () => {
  console.log(`Echo server listening on port ${PORT}`);
  console.log(`Try sending requests to http://localhost:${PORT}/`);
  console.log('For example:');
  console.log(`curl -X POST -H "Content-Type: application/json" -d '{"message": "hello"}' http://localhost:${PORT}/test`);
  console.log(`curl http://localhost:${PORT}/another/path?query=param`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
}); 