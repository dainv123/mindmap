import { Router } from 'express';

const router = Router();

const accounts = [];

const validate = (req, res, next) => {
  console.log('=== REQUEST DEBUG === 111');
  console.log('req.params:', req.params);    // { id: '123' }
  console.log('req.query:', req.query);      // { q: 'abc' }
  console.log('req.body:', req.body);        // { username: 'test' }
  console.log('========================');
  // console.log('validate:', req);
  if (!req.body || !req.body.username || !req.body.username.length) {
   
    return res.status(400).json({
      error: "username invalid"
    });
  }
  next();
}

router.get('/health', (req, res) => {
  res.send({
    status: 200
  })
})

router.post('/sign-in/:id', validate, (req, res) => {
  // accounts.push({
  //   username: 
  // })
  console.log('param:', req.params)
  
  res.send({
    status: 200,
  })
})


router.post('/sign-up', (req, res) => {
  res.send({  
    status: 200
  })
})

export default router;

// TODO: Import express Router

// TODO: Import validation middleware

// TODO: Import user store

// TODO: POST /register
// - Validate: email (valid format), name (required), password (min 6 chars)
// - Check if user exists
// - Create user with hashed password (or plain for simplicity)
// - Return 201 with user data (without password)

// TODO: POST /login
// - Validate: email, password
// - Find user by email
// - Verify password
// - Return 200 with user data and token/session

// TODO: Export router

