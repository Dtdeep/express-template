# express-template

clone or fork the project

npm i

create your database in psql and add connection string in .env as well as other environment variables:

PORT = Integer
SECRET = Sring
JWT_SECRET = String
DATABASE_URL = postgresql://<role_name>:<role_password>@localhost:5432/<database_name>

npx prisma db push
npx prisma generate
node script.js (if it returns something its good)
npm run node

if it runs then you can start developing!