import express from 'express';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.post('/auth/sign-in/:id', (req, res) => {
  console.log('=== REQUEST INFO ===');
  console.log('params:', req.params);
  console.log('query:', req.query);
  console.log('body:', req.body);
  console.log('==================');
  
  res.json({ 
    status: 200,
    message: 'Success',
    data: {
      params: req.params,
      query: req.query,
      body: req.body
    }
  });
});

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`🚀 Test server running on port ${PORT}`);
  console.log(`Test with: curl -X POST 'http://localhost:${PORT}/auth/sign-in/123?q=abc' -H 'Content-Type: application/json' -d '{"username": "test"}'`);
});
