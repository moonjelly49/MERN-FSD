# JWT Authentication with Secure Cookies

1. `npm install`
2. Copy `.env.example` to `.env`
3. Generate a secret and paste it into `JWT_SECRET`:
   `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
4. Start MongoDB
5. `node scripts/createAdmin.js` (then remove `ADMIN_PASSWORD` from `.env`)
6. `npm start`
7. Test with Postman at http://localhost:5000
