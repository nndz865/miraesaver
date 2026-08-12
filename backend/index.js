const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.post('/api/tiktok', async (req, res) => {
  const { url } = req.body

  if (!url || !url.includes('tiktok.com')) {
    return res.json({
      success: false,
      message: 'URL TikTok tidak valid'
    })
  }

  // Dummy response untuk testing
  return res.json({
    success: true,
    video: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4'
  })
})

app.listen(3000, '0.0.0.0', () => {
  console.log('Backend berjalan di port 3000')
})
