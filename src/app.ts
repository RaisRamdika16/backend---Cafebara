import express from 'express';
import 'dotenv/config';
import cors from 'cors';
// import userRoutes from './route/user.route.js';
import categoryRoutes from './route/category.route.js';
import menuRoutes from './route/menu.route.js';
import orderRoutes from './route/order.route.js';

const app: express.Application = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'API Cafebara berjalan normal di Vercel!',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      menus: 'GET /api/menus',
      orders: 'GET /api/orders'
    }
  });
});

// app.use('/api', userRoutes);
app.use('/api', categoryRoutes);
app.use('/api', menuRoutes);
app.use("/api", orderRoutes);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

export default app;

