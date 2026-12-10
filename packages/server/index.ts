import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Route
app.get('/', (req: Request, res: Response) => {
   res.send('Hello world'); //process.env.OPENAI_API_KEY
});

app.get('/api/hello', (req: Request, res: Response) => {
   res.json({ message: 'Hello world!' }); //process.env.OPENAI_API_KEY
});

// start web server
app.listen(port, () => {
   console.log(`Server is running on http://localhost:${port}`);
});
