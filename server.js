const express = require('express');
const multer = require('multer');
const cors = require('cors');
const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend is running');
});

app.post('/api/v1/items/identify', upload.single('image'), async (req, res) => {
  const fakeImageUrl = `https://example.com/${req.file.filename}`;

  return res.json({
    item_id: '12345',
    suggested_query: 'Sample item from image',
    image_url: fakeImageUrl
  });
});

app.post('/api/v1/items/search', async (req, res) => {
  const { item_id, override_query } = req.body;

  return res.json({
    item_id,
    final_query: override_query,
    avg_price: 50,
    min_price: 40,
    max_price: 60,
    currency: 'USD',
    listings: [
      {
        id: '1',
        marketplace: 'ebay',
        title: `${override_query} example listing`,
        price: 50,
        currency: 'USD',
        sold_at: new Date(),
        url: 'https://www.ebay.com/example',
        condition: 'Used'
      }
    ]
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));