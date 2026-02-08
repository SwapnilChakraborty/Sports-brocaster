const express = require('express');
const app = express();
const PORT = 8000;

// JSON middleware
app.use(express.json());

// Root route with a short message
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Sports API!' });
});

// Start server and log URL
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
