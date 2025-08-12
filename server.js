const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '.')));

app.post('/rsvp', async (req, res) => {
  try {
    const { name, email, guests } = req.body;
    if (!name || !email || !guests) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Read existing RSVPs or initialize empty array
    let rsvps = [];
    try {
      const data = await fs.readFile('rsvps.json', 'utf8');
      rsvps = JSON.parse(data);
    } catch (error) {
      // File doesn't exist yet, start with empty array
    }

    // Add new RSVP
    rsvps.push({ name, email, guests, timestamp: new Date().toISOString() });

    // Save to file
    await fs.writeFile('rsvps.json', JSON.stringify(rsvps, null, 2));
    res.status(200).json({ message: 'RSVP saved successfully' });
  } catch (error) {
    console.error('Error saving RSVP:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});