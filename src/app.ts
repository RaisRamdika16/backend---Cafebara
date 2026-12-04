import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import userRoutes from './route/user.route.js';
import categoryRoutes from './route/category.route.js';
import menuRoutes from './route/menu.route.js';
import orderRoutes from './route/order.route.js';

const app: express.Application = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', userRoutes);
app.use('/api', categoryRoutes);
app.use('/api', menuRoutes);
app.use("/api", orderRoutes);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

export default app;

