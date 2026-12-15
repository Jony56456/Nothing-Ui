
import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import products from '../../json/products.json'

export default function AISalesman() {
  const navigate = useNavigate()
  const recognition = useRef(null)
  const [active, setActive] = useState(false)
  const [language, setLanguage] = useState('bn-BD')
  const [message, setMessage] = useState('Assistant Ready')

  const speak = (text) => {
    speechSynthesis.cancel()
    const voice = new SpeechSynthesisUtterance(text)
    voice.lang = language
    voice.onend = () => {
      if (active) recognition.current?.start()
    }
    speechSynthesis.speak(voice)
  }

  const search = (text) => {
    const word = text.toLowerCase().replace(/[^\w\s]/g, '').trim()

    const product = products.find(p =>
      word.includes(p.name.toLowerCase()) ||
      p.name.toLowerCase().includes(word)
    )

    if (product) {
      speak(`${product.name}, Price ${product.price}`)
      navigate(`/products/${product.id}?Color=${encodeURIComponent(product.colors[0].name)}`)
      return
    }

    const category = products.filter(p =>
      word.includes(p.category.toLowerCase()) ||
      word.includes('category') && word.includes(p.category.toLowerCase())
    )

    if (category.length) {
      speak(category.map((p, i) => `${i + 1}. ${p.name}, ${p.price}`).join('. '))
      return
    }

    speak('Product not found. Please try another product.')
  }

  const start = () => {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!Speech) return setMessage('Speech Recognition not supported')

    const r = new Speech()
    recognition.current = r
    r.lang = language
    r.continuous = true
    r.interimResults = false

    r.onstart = () => setMessage('Listening...')
    r.onresult = e => {
      const text = e.results[e.results.length - 1][0].transcript
      setMessage(text)
      search(text)
    }
    r.onerror = e => setMessage(`Error: ${e.error}`)
    r.onend = () => {
      if (active) setTimeout(() => recognition.current?.start(), 500)
    }

    setActive(true)
    setMessage('Starting...')
    speak('স্বাগতম! আমি আপনাকে কীভাবে সাহায্য করতে পারি?')
    setTimeout(() => {
      try { r.start() } catch {}
    }, 2500)
  }

  const stop = () => {
    setActive(false)
    recognition.current?.stop()
    speechSynthesis.cancel()
    setMessage('Stopped')
  }

  return (
    <div className="p-5 flex flex-col gap-4">
      <h2>AI Salesman</h2>

      <select value={language} onChange={e => setLanguage(e.target.value)}>
        <option value="bn-BD">বাংলা</option>
        <option value="en-US">English</option>
      </select>

      <div>Status: {message}</div>

      <div className="flex gap-3">
        <button onClick={start} disabled={active}>Start</button>
        <button onClick={stop} disabled={!active}>Stop</button>
      </div>
    </div>
  )
}
