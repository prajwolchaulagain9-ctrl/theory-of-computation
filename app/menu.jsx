'use client'

export default function Menu() {
  return <button id="menu" onClick={() => {
    document.getElementById('nav').classList.toggle('open')
    window.scrollTo(0, 0)
  }}>☰ Lessons</button>
}
