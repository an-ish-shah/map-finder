import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

import chatRoutes from './routes/chatRoutes';

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

app.use('/api', chatRoutes);

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
