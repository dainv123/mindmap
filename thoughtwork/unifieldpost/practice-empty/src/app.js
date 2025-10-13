import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRouter from './routes/auth.js';
import path from 'path'

// TODO: Import required packages (express, helmet, cors, morgan, etc.)

// TODO: Initialize Express app
const app = express();

// TODO: Add security middleware (helmet)
app.use(helmet());
// including some security method:
// xss basic// inject script from htlm
// encape: to sanitizier input value
// sql injection can use the typeorm
// force use https only: strick transfer security
// csrf: fake request from users
// get token and request to server based on the token?
// same site cookie, otp, recapcha, csrf token
//cors: allow cros domain can access to app
// creadential: true
// communicate via cookie, session, tls certificate
// rate-limit: express-rate-limit + redis



// TODO: Add CORS middleware
app.use(cors())

// TODO: Add logging middleware (morgan)

// TODO: Parse JSON bodies
app.use(express.json())

// TODO: Add rate limiting

// middle ware
const validate = (req, res, next) => {
  // console.log('validate:', req);
  if (!req.body || !req.body.username || !req.body.username.length) {
    console.log('=== REQUEST DEBUG ===');
    console.log('req.params:', req.params);    // { id: '123' }
    console.log('req.query:', req.query);      // { q: 'abc' }
    console.log('req.body:', req.body);        // { username: 'test' }
    console.log('========================');
    return res.status(400).json({
      error: "username invalid"
    });
  }
  next();
}

const __path = path.resolve();

app.use('/static', express.static(path.join(__path, 'build')))

// TODO: Define routes
// - GET /health
app.get('/health', (req, res) => {
  console.log(req.query)
  res.send({ status: 200 })
})

// - /auth routes (register, login)
app.use('/auth', validate, authRouter);

// - /invoices routes (create, list, update status)
// app.use('/invoice', middleware, authRouter);

app.use((req, res) => {
  res.json({
    status: 400,
    msg: 'Page not found'
  })
})




app.use((req, res, next) => {
  const r = res.json;

  res.json = function (data) {
    return r.call(this, { ...data, a: 1 });
  }

  next()
})
// TODO: Add error handling middleware

const errorHandler = (err, req, res, next) => {
  if (error.message) {
    req.status(400).json({
      error: "internal server error",
    })
  }

  next();
}

app.use(errorHandler)

// app.use((error, req, res, next) => {
//   console.log('Error:', error)

//   if (error && error) {
//     return res.status(200).json({
//       status: 501,
//       error: 'Something went wrong'
//     })
//   }

//   next();
// })



// TODO: Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`[api] listening on :${PORT}`));


