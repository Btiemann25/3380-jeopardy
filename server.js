import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serves Jeopardy app over express server
const app = express();
const PORT = 8000;

// Serves all files in src
app.use('/src', express.static(path.join(__dirname, 'src')));

// Serves promise-polyfill pkg 
app.use(
	'/node_modules/promise-polyfill',
	express.static(path.join(__dirname, 'node_modules', 'promise-polyfill'))
);

// Serves index.html when main URL is opened
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'index.html'));
});

// Starts listening for connections
app.listen(PORT, () => {
	console.log(`Jeopardy game running on port ${PORT}`);
});