import './css/main.css'
import { renderVideoSphere } from './videoSphere'

document.addEventListener('DOMContentLoaded', async () => {
  const sphereContainer = document.getElementById('sphere-container')
  if (!sphereContainer) return

  const response = await fetch('/data/videos.json')
  const data = await response.json()

  sphereContainer.dataset.videos = JSON.stringify(data)

  renderVideoSphere(sphereContainer)
})
