import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="container">
    <h1>MiraeSaver</h1>
    <p>Download video TikTok tanpa watermark</p>

    <div class="card">
      <input id="url" type="text" placeholder="Tempel link TikTok di sini" />
      <button id="downloadBtn">Download</button>
    </div>

    <div id="result"></div>
  </div>
`

document.getElementById('downloadBtn').addEventListener('click', async () => {
  const url = document.getElementById('url').value.trim()
  const result = document.getElementById('result')

  if (!url) {
    result.innerHTML = '<p>Masukkan URL TikTok</p>'
    return
  }

  result.innerHTML = '<p>Memproses...</p>'

  try {
    const res = await fetch('http://127.0.0.1:3000/api/tiktok', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    })

    const data = await res.json()

    if (data.success) {
      result.innerHTML = `
        <video controls src="${data.video}" width="100%"></video>
        <a href="${data.video}" target="_blank">Buka Video</a>
      `
    } else {
      result.innerHTML = `<p>${data.message}</p>`
    }
  } catch (e) {
    result.innerHTML = '<p>Server backend tidak berjalan</p>'
  }
})
