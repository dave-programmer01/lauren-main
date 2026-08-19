import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import defaultSong from './assets/ssstik.io_1774227383309.mp3'

// ─── THE DATE ───────────────────────────────────────────────────────────────
// The day she said yes.
const TOGETHER_SINCE = '2026-08-18T21:00:00'
const TOGETHER_SINCE_LABEL = 'August 18, 2026'

// ─── DATA ───────────────────────────────────────────────────────────────────
const LOVE_QUOTES = [
  { text: "You are my today and all of my tomorrows.", author: "Leo Christopher" },
  { text: "In all the world, there is no heart for me like yours.", author: "Maya Angelou" },
  { text: "I love you not only for what you are, but for what I am when I am with you.", author: "Roy Croft" },
  { text: "You are my sun, my moon, and all of my stars.", author: "E.E. Cummings" },
  { text: "Whatever our souls are made of, yours and mine are the same.", author: "Emily Brontë" },
  { text: "If I know what love is, it is because of you.", author: "Hermann Hesse" },
  { text: "I would rather spend one lifetime with you, than face all the ages of this world alone.", author: "J.R.R. Tolkien" },
  { text: "Absence is to love what wind is to fire: it extinguishes the small and kindles the great.", author: "Roger de Bussy-Rabutin" },
  { text: "You make me want to be a better version of myself, every single day.", author: "Unknown" },
  { text: "Just when I think that it is impossible to love you any more, you prove me wrong.", author: "Unknown" },
  { text: "You are the poem I never knew how to write and this life is the story I have always wanted to tell.", author: "Tyler Knott" },
  { text: "My heart is and always will be yours.", author: "Jane Austen" },
  { text: "I fell in love with you the way you fall asleep: slowly, and then all at once.", author: "John Green" },
  { text: "You are my favorite notification.", author: "Unknown" },
  { text: "The simple lack of her is more to me than others' presence.", author: "Edward Thomas" },
  { text: "Home is not a place. For me, it turned out to be a person.", author: "Unknown" },
  { text: "Every love story is beautiful, but ours is my favorite.", author: "Unknown" },
  { text: "You are the first and last thing on my mind each day.", author: "Unknown" },
  { text: "Distance means so little when someone means so much.", author: "Tom McNeal" },
  { text: "I choose you. And I'll choose you over and over. Without pause, without a doubt.", author: "Unknown" },
  { text: "You are everything I never knew I always wanted.", author: "Fools Rush In" },
  { text: "I carry your heart with me. I carry it in my heart.", author: "E.E. Cummings" },
  { text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
  { text: "You are my person. And I am yours. That's what I know.", author: "Grey's Anatomy" },
  { text: "In your smile I see something more beautiful than the stars.", author: "Beth Revis" },
  { text: "I never want to stop making memories with you.", author: "Pierre Jeanty" },
  { text: "How lucky I am to have something that makes saying goodnight so hard.", author: "A.A. Milne" },
  { text: "You are the reason I look forward to waking up.", author: "Unknown" },
  { text: "Loving you is the most natural thing in the world.", author: "Unknown" },
  { text: "You are my calm in every storm, even from a thousand miles away.", author: "Unknown" },
  { text: "Being deeply loved by someone gives you strength; loving someone deeply gives you courage.", author: "Lao Tzu" },
  { text: "I look at you and see the rest of my life in front of my eyes.", author: "Unknown" },
]

// Our world — everything here actually happened, across a screen.
const MEMORIES = [
  { emoji: '💬', title: 'The First Message', desc: 'Neither of us knew what we were starting' },
  { emoji: '🌙', title: 'Texting Till Sunrise', desc: 'We kept saying "one more message"' },
  { emoji: '⌨️', title: 'The Typing Dots', desc: 'Still the best three dots on earth' },
  { emoji: '📞', title: 'The One Call', desc: 'Once. So far. I still think about it.' },
  { emoji: '🎵', title: 'This Song', desc: 'Pressed play at the same second' },
  { emoji: '🕰️', title: 'Different Clocks', desc: 'Somehow we always found the same hour' },
  { emoji: '💌', title: 'Your Messages', desc: 'Still my favorite thing to wake up to' },
  { emoji: '💗', title: 'August 18th', desc: 'You said yes. Everything changed.' },
]

// Our story, in order.
const TIMELINE = [
  { icon: '✨', when: 'The beginning', title: 'Two strangers on the internet', text: 'Out of everyone online that day, somehow it was you.' },
  { icon: '💬', when: 'Then', title: 'We did not stop texting', text: 'Days of messages. Then weeks. Then checking my phone became the best part of the day.' },
  { icon: '📞', when: 'One night', title: 'We actually called', text: 'Just the once, so far. I was nervous the whole time and I would do it again tomorrow.' },
  { icon: '🌙', when: 'Every night since', title: 'Typing until neither of us can keep our eyes open', text: 'Terrible sleep schedules. Worth every lost hour.' },
  { icon: '💗', when: TOGETHER_SINCE_LABEL, title: 'You said yes', text: 'The best message I have ever received. I still open it and read it again.', highlight: true },
  { icon: '✈️', when: 'Someday, for real', title: 'The day the screen goes away', text: 'A door instead of a goodnight text. I am not rushing it. I just know it is coming.', future: true },
]

// Open-when letters, for the days the distance gets loud.
const OPEN_WHEN = [
  {
    emoji: '💤', label: 'Open when you can’t sleep',
    body: 'Then text me. I mean it — wake me up. I would rather lose the sleep than let you lie there alone with your thoughts. And if I don’t reply right away, know this: whatever hour it is where you are, I would have wanted you to send it anyway. The message will be there when I wake up, and so will I.',
  },
  {
    emoji: '🌧️', label: 'Open when you’ve had a bad day',
    body: 'You don’t have to be okay for me. You don’t have to make it a funny story first. Send me the ugly version, the unedited one. I am not going anywhere, and I have never once thought less of you for being human.',
  },
  {
    emoji: '🥺', label: 'Open when you miss me',
    body: 'Good news: I miss you too. Constantly. Right now, probably. Missing you is just proof this is real — you cannot miss something that never mattered. Put on our song and know I am somewhere doing exactly the same thing.',
  },
  {
    emoji: '🌍', label: 'Open when the distance feels too big',
    body: 'The distance is temporary. This is not. Every mile between us is a logistics problem, and logistics problems get solved. What we have is not a logistics problem. Hold on. I am closing the gap, slowly, on my end too.',
  },
  {
    emoji: '😤', label: 'Open when we’ve argued',
    body: 'I am still here. Being upset with you and being crazy about you have never once cancelled each other out. Take the time you need — but do not build a wall out of one bad night. I choose you even on the days we are not good at this.',
  },
  {
    emoji: '🎉', label: 'Open when something good happens',
    body: 'Tell me first. I do not care what time it is or how small you think it is. I want the tiny wins, the weird ones, the ones nobody else would get excited about. I am already proud of you — this is just the part where I get to say it out loud.',
  },
  {
    emoji: '🪞', label: 'Open when you feel like too much',
    body: 'You are not too much. You have just been around people who could not hold all of you. I can. I want the loud, the quiet, the overthinking at 3am, all of it. There is no version of you that I signed up for and no version I did not.',
  },
  {
    emoji: '💗', label: 'Open when you forget how this started',
    body: 'We met online. No coincidence, no mutual friend, no crowded room. Just two people who kept choosing to show up for each other, every single day, with nothing forcing us to. That is rarer than any meet-cute. We picked this. We keep picking it.',
  },
]

// Reasons — click for another.
const REASONS = [
  'The way you type faster when you’re excited about something.',
  'The way you text at 2am. Slower. Softer. More honest.',
  'You listen to the whole thing before answering.',
  'You make an ordinary Tuesday feel like an event.',
  'Even the gaps between messages feel like company.',
  'You laugh at your own jokes, and I love that.',
  'You remember the small things I mention once.',
  'You never make me feel like a bother.',
  'The way you say my name.',
  'You are kind when nobody is watching you be kind.',
  'You got attached to someone through a screen and were brave enough to admit it.',
  'You send the good news first.',
  'You are the only notification I check immediately.',
  'I heard your voice exactly once and it rearranged something.',
  'You chose the harder version of love on purpose.',
  'You make me want to be someone worth waiting for.',
  'You said yes.',
]

const CARD_EMOJIS = ['💖', '🌹', '🦋', '✨', '🌙', '💫', '🌸', '🎀']

const LOVE_WORDS = [
  { word: 'GIRLFRIEND', hint: 'What you officially became on August 18th' },
  { word: 'FOREVER', hint: 'How long I plan on doing this' },
  { word: 'SOULMATE', hint: 'What you are to me' },
  { word: 'HEARTBEAT', hint: 'You make mine race, through a screen' },
  { word: 'MIDNIGHT', hint: 'Our favorite hour to text' },
  { word: 'DISTANCE', hint: 'The only thing I would delete' },
  { word: 'SOMEDAY', hint: 'When I finally get to hug you' },
  { word: 'CHERISHED', hint: 'How I hold you' },
  { word: 'BEAUTIFUL', hint: 'Inside and out' },
  { word: 'RADIANT', hint: 'Your smile' },
]

const FALLING_ITEMS = ['💖', '🌸', '✨', '🦋', '💕', '🌺', '💝', '⭐']

// ─── HELPER: time format ─────────────────────────────────────────────────────
const fmt = (s) => {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

const daysTogether = () =>
  Math.max(0, Math.floor((Date.now() - new Date(TOGETHER_SINCE).getTime()) / 86400000)) + 1

// ─── PARTICLES ───────────────────────────────────────────────────────────────
function Particles() {
  const petals = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: `${(i * 7.1) % 100}%`,
    delay: `${(i * 1.3) % 8}s`,
    duration: `${8 + (i % 5) * 2}s`,
    emoji: ['🌸', '🌺', '🌹', '✨', '💕', '🍀'][i % 6],
  }))

  const [stars] = useState(() => Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${(i * 0.4) % 5}s`,
    duration: `${2 + (i % 3)}s`,
    size: `${2 + (i % 3)}px`,
  })))

  return (
    <div className="particles" aria-hidden="true">
      {petals.map(p => (
        <span key={p.id} className="petal" style={{
          left: p.left,
          animationDelay: p.delay,
          animationDuration: p.duration,
        }}>{p.emoji}</span>
      ))}
      {stars.map(s => (
        <div key={`star-${s.id}`} className="star-particle" style={{
          left: s.left,
          top: s.top,
          animationDelay: s.delay,
          animationDuration: s.duration,
          width: s.size,
          height: s.size,
        }} />
      ))}
    </div>
  )
}

// ─── INTRO GATE ──────────────────────────────────────────────────────────────
// A sealed envelope. She has to open it. Also unlocks audio autoplay.
function IntroGate({ onOpen }) {
  const [leaving, setLeaving] = useState(false)

  const open = () => {
    setLeaving(true)
    onOpen()
  }

  return (
    <div className={`intro-gate ${leaving ? 'leaving' : ''}`} onClick={open}>
      <div className="intro-inner">
        <div className="intro-stamp">day {daysTogether()}</div>
        <div className="intro-envelope">💌</div>
        <h1 className="intro-title">For Lauren</h1>
        <p className="intro-sub">
          You said yes on {TOGETHER_SINCE_LABEL}.<br />So I built you something.
        </p>
        <button className="btn btn-primary intro-btn" onClick={open} id="intro-open-btn">
          Open it 💗
        </button>
        <div className="intro-hint">turn your sound on ♪</div>
      </div>
    </div>
  )
}

// ─── MUSIC PLAYER ────────────────────────────────────────────────────────────
function MusicPlayer({ autoPlay }) {
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.6)
  const [songName, setSongName] = useState('Our Song')
  const audioRef = useRef(null)
  const fileRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.src = defaultSong
    audio.loop = true
    const onTime = () => setCurrentTime(audio.currentTime)
    const onMeta = () => setDuration(audio.duration)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  // The envelope click counts as a user gesture, so the song can start itself.
  useEffect(() => {
    if (!autoPlay) return
    audioRef.current?.play().catch(() => {})
  }, [autoPlay])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) audio.pause()
    else audio.play().catch(() => {})
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    const audio = audioRef.current
    audio.src = url
    audio.loop = true
    setSongName(file.name.replace(/\.[^/.]+$/, ''))
    audio.play().catch(() => {})
  }

  const seek = (e) => {
    if (!duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    audioRef.current.currentTime = pct * duration
  }

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <div className="music-player glass-card">
      <audio ref={audioRef} loop />
      <div className={`player-album ${playing ? 'spinning' : ''}`} onClick={togglePlay} title="Click to play/pause">
        <div className="player-album-img" style={{
          background: 'linear-gradient(135deg, #c9184a, #7b2d8b)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '4rem', borderRadius: '50%',
        }}>💿</div>
      </div>
      <div className="player-song-title">{songName}</div>
      <div className="player-artist">The one we pressed play on together ♪</div>

      <div className="player-controls">
        <button className="player-btn" title="Restart" onClick={() => { audioRef.current.currentTime = 0 }}>⏮</button>
        <button className="play-btn" id="play-pause-btn" onClick={togglePlay} title={playing ? 'Pause' : 'Play'}>
          {playing ? '⏸' : '▶'}
        </button>
        <button className="player-btn" title="Loop is always on">🔁</button>
      </div>

      <div className="player-progress">
        <div className="progress-bar" onClick={seek} role="slider" aria-valuenow={progress}>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-times">
          <span>{fmt(currentTime)}</span>
          <span>{duration ? fmt(duration) : '∞'}</span>
        </div>
      </div>

      <div className="volume-row">
        <span>🔈</span>
        <input
          className="volume-slider"
          type="range" min="0" max="1" step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          aria-label="Volume"
        />
        <span>🔊</span>
      </div>

      <div className="upload-hint">
        <label className="upload-label" htmlFor="music-upload">🔄 Put your song on instead</label>
        <input
          id="music-upload"
          type="file"
          accept="audio/*"
          ref={fileRef}
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  )
}

// ─── DAILY QUOTE ─────────────────────────────────────────────────────────────
function DailyQuote() {
  const today = new Date()
  const [quoteIdx, setQuoteIdx] = useState(today.getDate() % LOVE_QUOTES.length)
  const [transitioning, setTransitioning] = useState(false)

  const changeQuote = (dir) => {
    setTransitioning(true)
    setTimeout(() => {
      setQuoteIdx(i => (i + dir + LOVE_QUOTES.length) % LOVE_QUOTES.length)
      setTransitioning(false)
    }, 300)
  }

  const quote = LOVE_QUOTES[quoteIdx]
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="quote-section">
      <div className="quote-card glass-card">
        <div className="quote-date">{dateStr} · day {daysTogether()} of us</div>
        <span className="quote-icon">💌</span>
        <p className={`quote-text ${transitioning ? 'transitioning' : ''}`}>
          "{quote.text}"
        </p>
        <p className={`quote-author ${transitioning ? 'transitioning' : ''}`}>— {quote.author}</p>
        <div className="quote-actions">
          <button className="btn btn-secondary" onClick={() => changeQuote(-1)} id="prev-quote">← Previous</button>
          <button className="btn btn-primary" onClick={() => changeQuote(1)} id="next-quote">Next Quote →</button>
        </div>
      </div>
    </div>
  )
}

// ─── OUR STORY (TIMELINE) ────────────────────────────────────────────────────
function Story() {
  return (
    <div className="story">
      {TIMELINE.map((item, i) => (
        <div
          key={i}
          className={`story-item ${item.highlight ? 'highlight' : ''} ${item.future ? 'future' : ''}`}
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          <div className="story-dot">{item.icon}</div>
          <div className="story-body glass-card">
            <div className="story-when">{item.when}</div>
            <div className="story-title">{item.title}</div>
            <div className="story-text">{item.text}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── OPEN WHEN LETTERS ───────────────────────────────────────────────────────
function OpenWhen() {
  const [open, setOpen] = useState(null)

  return (
    <>
      <div className="openwhen-grid">
        {OPEN_WHEN.map((l, i) => (
          <button
            key={i}
            className="openwhen-card"
            onClick={(e) => { e.stopPropagation(); setOpen(i) }}
            id={`openwhen-${i}`}
          >
            <span className="openwhen-emoji">{l.emoji}</span>
            <span className="openwhen-label">{l.label}</span>
            <span className="openwhen-seal">sealed 💗</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="letter-modal" onClick={() => setOpen(null)}>
          <div className="letter-modal-card glass-card" onClick={(e) => e.stopPropagation()}>
            <div className="letter-modal-emoji">{OPEN_WHEN[open].emoji}</div>
            <div className="letter-modal-label">{OPEN_WHEN[open].label}</div>
            <p className="letter-modal-body">{OPEN_WHEN[open].body}</p>
            <div className="letter-sig">— yours 💗</div>
            <button className="btn btn-secondary" onClick={() => setOpen(null)} id="close-openwhen">
              Seal it back up
            </button>
          </div>
        </div>
      )}
    </>
  )
}

// ─── REASONS ─────────────────────────────────────────────────────────────────
function Reasons() {
  const [seen, setSeen] = useState([0])
  const [idx, setIdx] = useState(0)

  const another = (e) => {
    e.stopPropagation()
    const next = (idx + 1) % REASONS.length
    setIdx(next)
    setSeen(s => (s.includes(next) ? s : [...s, next]))
  }

  return (
    <div className="reasons">
      <div className="reasons-counter">
        reason {idx + 1} of {REASONS.length} · {seen.length} found
      </div>
      <div className="reasons-card glass-card" key={idx}>
        <span className="reasons-quote">“</span>
        <p className="reasons-text">{REASONS[idx]}</p>
      </div>
      <button className="btn btn-primary" onClick={another} id="another-reason">
        Give me another reason 💗
      </button>
      <div className="reasons-dots">
        {REASONS.map((_, i) => (
          <span key={i} className={`reasons-dot ${seen.includes(i) ? 'on' : ''} ${i === idx ? 'now' : ''}`} />
        ))}
      </div>
    </div>
  )
}

// ─── MEMORY MATCH GAME ───────────────────────────────────────────────────────
function MemoryMatchGame() {
  const makeCards = () => {
    const deck = [...CARD_EMOJIS, ...CARD_EMOJIS]
      .map((e, id) => ({ id, emoji: e, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5)
    return deck
  }

  const [cards, setCards] = useState(makeCards)
  const [flipped, setFlipped] = useState([])
  const [moves, setMoves] = useState(0)
  const [msg, setMsg] = useState('')
  const checking = useRef(false)

  const flip = (idx) => {
    if (checking.current) return
    const card = cards[idx]
    if (card.flipped || card.matched || flipped.length === 2) return
    const newCards = cards.map((c, i) => i === idx ? { ...c, flipped: true } : c)
    setCards(newCards)
    const newFlipped = [...flipped, idx]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      checking.current = true
      setMoves(m => m + 1)
      const [a, b] = newFlipped
      if (newCards[a].emoji === newCards[b].emoji) {
        setTimeout(() => {
          setCards(c => c.map((card, i) => (i === a || i === b) ? { ...card, matched: true } : card))
          setFlipped([])
          checking.current = false
          const matched = newCards.filter(c => c.matched).length + 2
          if (matched === newCards.length) setMsg('You matched them all! 💖')
          else setMsg('A perfect match! 💕')
          setTimeout(() => setMsg(''), 1800)
        }, 400)
      } else {
        setTimeout(() => {
          setCards(c => c.map((card, i) => (i === a || i === b) ? { ...card, flipped: false } : card))
          setFlipped([])
          checking.current = false
        }, 800)
      }
    }
  }

  const reset = () => { setCards(makeCards()); setFlipped([]); setMoves(0); setMsg('') }

  return (
    <div>
      <div className="game-msg">{msg || `Moves: ${moves} 💝`}</div>
      <div className="memory-game-grid" id="memory-game-grid">
        {cards.map((card, i) => (
          <button
            key={`${card.id}-${i}`}
            className={`memory-game-card ${card.flipped || card.matched ? 'flipped' : ''}`}
            onClick={() => flip(i)}
            aria-label={`Card ${i + 1}`}
          >
            <div className="memory-game-card-inner">
              <div className="card-front">💗</div>
              <div className="card-back">{card.emoji}</div>
            </div>
          </button>
        ))}
      </div>
      <button className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={reset} id="reset-memory">Shuffle 🔀</button>
    </div>
  )
}

// ─── HEART CATCH GAME ────────────────────────────────────────────────────────
function HeartCatchGame() {
  const [score, setScore] = useState(0)
  const [items, setItems] = useState([])
  const [catcherX, setCatcherX] = useState(50)
  const [active, setActive] = useState(false)
  const gameRef = useRef(null)
  const itemsRef = useRef([])
  const scoreRef = useRef(0)
  const frameRef = useRef(null)
  const spawnRef = useRef(null)

  const startGame = () => {
    setScore(0); scoreRef.current = 0
    setItems([]); itemsRef.current = []
    setActive(true)
  }

  useEffect(() => {
    if (!active) return
    let id = 0

    const spawn = () => {
      const newItem = {
        id: id++,
        x: 5 + Math.random() * 90,
        y: 0,
        emoji: FALLING_ITEMS[Math.floor(Math.random() * FALLING_ITEMS.length)],
        speed: 0.35 + Math.random() * 0.3,
      }
      itemsRef.current = [...itemsRef.current, newItem]
      spawnRef.current = setTimeout(spawn, 700 + Math.random() * 400)
    }
    spawnRef.current = setTimeout(spawn, 300)

    const tick = () => {
      const game = gameRef.current
      if (!game) return
      itemsRef.current = itemsRef.current
        .map(it => ({ ...it, y: it.y + it.speed * 2 }))
        .filter(it => {
          if (it.y >= 90) {
            const catcher = catcherRef.current
            if (Math.abs(it.x - catcher) < 7) {
              scoreRef.current += 1
              setScore(scoreRef.current)
            }
            return false
          }
          return true
        })
      setItems([...itemsRef.current])
      frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)

    return () => {
      clearTimeout(spawnRef.current)
      cancelAnimationFrame(frameRef.current)
    }
  }, [active])

  const catcherRef = useRef(50)

  const handleMove = useCallback((e) => {
    if (!gameRef.current || !active) return
    const rect = gameRef.current.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const pct = ((clientX - rect.left) / rect.width) * 100
    const clamped = Math.max(3, Math.min(97, pct))
    setCatcherX(clamped)
    catcherRef.current = clamped
  }, [active])

  return (
    <div>
      <div className="game-msg">Score: {score} 💖</div>
      {!active ? (
        <button className="btn btn-primary" onClick={startGame} id="start-catch-game">Start Catching! 🎮</button>
      ) : (
        <button className="btn btn-secondary" onClick={() => setActive(false)} id="stop-catch-game">Stop</button>
      )}
      <div
        className="catch-game"
        ref={gameRef}
        onMouseMove={handleMove}
        onTouchMove={handleMove}
        id="catch-game-area"
        style={{ marginTop: '1rem', cursor: active ? 'none' : 'default' }}
      >
        <div className="catch-score">catch the love! ✨</div>
        {items.map(it => (
          <div key={it.id} className="falling-item" style={{ left: `${it.x}%`, top: `${it.y}%` }}>
            {it.emoji}
          </div>
        ))}
        <div className="catcher" style={{ left: `${catcherX}%` }} />
      </div>
    </div>
  )
}

// ─── WORD GAME ───────────────────────────────────────────────────────────────
function WordGame() {
  const pick = () => LOVE_WORDS[Math.floor(Math.random() * LOVE_WORDS.length)]
  const [current, setCurrent] = useState(pick)
  const [guessed, setGuessed] = useState([])
  const [msg, setMsg] = useState('')

  const wrong = guessed.filter(l => !current.word.includes(l)).length
  const livesLeft = 6 - wrong
  const won = [...current.word].every(l => guessed.includes(l))
  const lost = livesLeft <= 0

  const guess = (letter) => {
    if (guessed.includes(letter) || won || lost) return
    const next = [...guessed, letter]
    setGuessed(next)
    if (!current.word.includes(letter)) {
      const newLives = 6 - next.filter(l => !current.word.includes(l)).length
      if (newLives <= 0) setMsg("You'll get it next time! 💕")
    } else {
      const allGuessed = [...current.word].every(l => next.includes(l))
      if (allGuessed) setMsg("You got it! You're amazing! 🎉")
    }
  }

  const reset = () => {
    setCurrent(pick())
    setGuessed([])
    setMsg('')
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

  return (
    <div className="word-game">
      <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.3rem', fontStyle: 'italic' }}>
        Hint: {current.hint}
      </div>
      <div className="heart-lives">
        {Array(6).fill('💗').map((heart, i) => (
          <span key={i} style={{ opacity: i < livesLeft ? 1 : 0.2, transition: 'opacity 0.3s' }}>{heart}</span>
        ))}
      </div>
      <div className="word-display">
        {[...current.word].map((letter, i) => (
          <span key={i} className={`word-letter ${guessed.includes(letter) ? 'revealed' : ''}`}>
            {guessed.includes(letter) ? letter : '_'}
          </span>
        ))}
      </div>
      <div className="game-msg">{msg}</div>
      <div className="word-keyboard" id="word-game-keyboard">
        {alphabet.map(l => {
          const isGuessed = guessed.includes(l)
          const isCorrect = isGuessed && current.word.includes(l)
          const isWrong = isGuessed && !current.word.includes(l)
          return (
            <button
              key={l}
              className={`key-btn ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
              disabled={isGuessed || won || lost}
              onClick={() => guess(l)}
              id={`key-${l}`}
            >{l}</button>
          )
        })}
      </div>
      {(won || lost) && (
        <button className="btn btn-primary" onClick={reset} id="reset-word-game" style={{ marginTop: '0.5rem' }}>
          {won ? '🎉 Play Again' : '💕 Try Again'}
        </button>
      )}
    </div>
  )
}

// ─── TIME TOGETHER ───────────────────────────────────────────────────────────
// Counts up from the moment she said yes. No guessing, no settings — it is a fact now.
const MILESTONES = [
  { days: 7, label: 'One week of us' },
  { days: 30, label: 'One month of us' },
  { days: 100, label: '100 days' },
  { days: 180, label: 'Half a year' },
  { days: 365, label: 'One whole year' },
  { days: 730, label: 'Two years' },
]

function Countdown() {
  const [since, setSince] = useState({ days: 0, hours: 0, mins: 0, secs: 0, total: 0 })

  useEffect(() => {
    const start = new Date(TOGETHER_SINCE)
    const calc = () => {
      const diff = Math.max(0, Date.now() - start.getTime())
      setSince({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
        total: diff,
      })
    }
    calc()
    const t = setInterval(calc, 1000)
    return () => clearInterval(t)
  }, [])

  const elapsedDays = since.total / 86400000
  const next = MILESTONES.find(m => m.days > elapsedDays) || MILESTONES[MILESTONES.length - 1]
  const prevDays = MILESTONES.filter(m => m.days <= elapsedDays).slice(-1)[0]?.days || 0
  const pct = Math.min(100, Math.max(0, ((elapsedDays - prevDays) / (next.days - prevDays)) * 100))
  const daysToNext = Math.max(0, Math.ceil(next.days - elapsedDays))

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="since-badge">
        Together since <strong>{TOGETHER_SINCE_LABEL}</strong> — the day you said yes 💗
      </div>

      <div className="countdown-grid">
        {[['days', '💛'], ['hours', '💜'], ['mins', '💖'], ['secs', '💙']].map(([key, emoji]) => (
          <div className="countdown-item glass-card" key={key} style={{ padding: '1rem 0.5rem' }}>
            <span className="countdown-num">{since[key].toString().padStart(2, '0')}</span>
            <span className="countdown-label">{key}</span>
            <div style={{ fontSize: '1.2rem', marginTop: '0.3rem' }}>{emoji}</div>
          </div>
        ))}
      </div>

      <div className="milestone glass-card">
        <div className="milestone-top">
          <span>Next: <strong>{next.label}</strong></span>
          <span>{daysToNext === 0 ? 'today 🎉' : `in ${daysToNext} ${daysToNext === 1 ? 'day' : 'days'}`}</span>
        </div>
        <div className="milestone-bar"><div className="milestone-fill" style={{ width: `${pct}%` }} /></div>
        <div className="milestone-note">
          That is {Math.floor(since.total / 3600000).toLocaleString()} hours of being yours,
          and every one of them counted.
        </div>
      </div>
    </div>
  )
}

const EGG_MESSAGES = [
  '🌸 You found a secret! Hi, girlfriend. 🌸',
  '💫 Another one! You are still the best thing that has happened to me. 💫',
  '🦋 Secret #3: I re-read the message where you said yes. Often. 🦋',
  '💖 Secret #4: I would have built ten of these websites. 💖',
  '✈️ Secret #5: I already know what I want to say when I finally see you. ✈️',
]

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [opened, setOpened] = useState(false)
  const [clickHearts, setClickHearts] = useState([])
  const eggCountRef = useRef(0)
  const [eggMsg, setEggMsg] = useState('')
  const [showEgg, setShowEgg] = useState(false)
  const [activeGame, setActiveGame] = useState('memory')
  const [ripples, setRipples] = useState([])
  const eggTimeoutRef = useRef(null)

  const handleClick = useCallback((e) => {
    const heart = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
      emoji: ['💖', '💕', '💗', '💓', '🌸', '✨'][Math.floor(Math.random() * 6)],
    }
    setClickHearts(prev => [...prev.slice(-10), heart])

    const ripple = { id: heart.id, x: e.clientX, y: e.clientY }
    setRipples(prev => [...prev.slice(-5), ripple])

    // easter egg: click the logo 5 times
    if (e.target.closest('.nav-logo')) {
      eggCountRef.current += 1
      const hit = eggCountRef.current
      if (hit % 5 === 0) {
        setEggMsg(EGG_MESSAGES[Math.floor((hit / 5 - 1) % EGG_MESSAGES.length)])
        setShowEgg(true)
        clearTimeout(eggTimeoutRef.current)
        eggTimeoutRef.current = setTimeout(() => setShowEgg(false), 3600)
      }
    }

    setTimeout(() => setClickHearts(prev => prev.filter(h => h.id !== heart.id)), 900)
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== ripple.id)), 800)
  }, [])

  // Heartbeat visualizer bars
  const [bars, setBars] = useState(Array(20).fill(10))
  useEffect(() => {
    const t = setInterval(() => {
      setBars(Array(20).fill(0).map(() => 8 + Math.random() * 52))
    }, 120)
    return () => clearInterval(t)
  }, [])

  // Reveal sections as they scroll into view
  useEffect(() => {
    if (!opened) return
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in') })
    }, { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [opened])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const day = daysTogether()

  return (
    <div className="app" onClick={handleClick}>
      <div className="bg-canvas" aria-hidden="true" />
      <Particles />

      {!opened && <IntroGate onOpen={() => setOpened(true)} />}

      {clickHearts.map(h => (
        <div key={h.id} className="click-heart" style={{ left: h.x - 14, top: h.y - 14 }}>{h.emoji}</div>
      ))}

      <div className="ripple-container">
        {ripples.map(r => (
          <div key={r.id} className="ripple-circle" style={{ left: r.x - 5, top: r.y - 5 }} />
        ))}
      </div>

      <div className={`egg-banner ${showEgg ? 'show' : ''}`} aria-live="polite">{eggMsg}</div>

      {/* NAV */}
      <nav>
        <div className="nav-logo" id="nav-logo" onClick={() => scrollTo('hero')}>Lauren &amp; Me 💗</div>
        <ul className="nav-links">
          <li><a onClick={() => scrollTo('story-section')}>Our Story</a></li>
          <li><a onClick={() => scrollTo('music-section')}>Music</a></li>
          <li><a onClick={() => scrollTo('openwhen-section')}>Open When</a></li>
          <li><a onClick={() => scrollTo('games-section')}>Games</a></li>
          <li><a onClick={() => scrollTo('letter-section')}>Letter</a></li>
          <li><a onClick={() => scrollTo('countdown-section')}>Us, in time</a></li>
        </ul>
      </nav>

      <div className="content">
        {/* ══ HERO ══ */}
        <section id="hero" className="hero">
          <div className="day-badge">Day {day} of being yours</div>
          <div className="hero-eyebrow">Yesterday you said yes. Today I made you this.</div>
          <h1 className="hero-title">Hi, girlfriend 💗</h1>
          <p className="hero-subtitle">
            We have never been in the same room. You are still the closest person to me.
          </p>
          <div className="hero-heart" role="img" aria-label="Beating heart" onClick={(e) => {
            e.stopPropagation()
            const hearts = Array(8).fill(0).map((_, i) => ({
              id: Date.now() + i,
              x: e.clientX + (Math.random() - 0.5) * 80,
              y: e.clientY + (Math.random() - 0.5) * 80,
              emoji: ['💖', '💕', '💗', '💓', '🌸', '✨', '🦋'][i],
            }))
            setClickHearts(prev => [...prev, ...hearts])
            hearts.forEach(h => setTimeout(() => setClickHearts(p => p.filter(c => c.id !== h.id)), 900))
          }}>💖</div>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scrollTo('letter-section')} id="hero-letter-btn">💌 Read your letter</button>
            <button className="btn btn-secondary" onClick={() => scrollTo('music-section')} id="hero-music-btn">🎵 Our song</button>
          </div>
          <div className="heartbeat-bar" aria-hidden="true">
            {bars.map((h, i) => (
              <div key={i} className="heartbeat-bar-item" style={{ height: `${h}%` }} />
            ))}
          </div>
        </section>

        {/* ══ OUR STORY ══ */}
        <section id="story-section" className="reveal" style={{ padding: '5rem 1.5rem', maxWidth: '760px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-eyebrow">How two strangers online got here</span>
            <h2 className="section-title">Our Story So Far</h2>
          </div>
          <Story />
        </section>

        {/* ══ MUSIC ══ */}
        <section id="music-section" className="reveal" style={{ maxWidth: '600px', margin: '0 auto', padding: '5rem 1.5rem' }}>
          <div className="section-header">
            <span className="section-eyebrow">Same song, two different rooms</span>
            <h2 className="section-title">Our Soundtrack</h2>
          </div>
          <MusicPlayer autoPlay={opened} />
        </section>

        {/* ══ QUOTE ══ */}
        <section id="quote-section" className="reveal" style={{ padding: '5rem 1.5rem' }}>
          <div className="section-header">
            <span className="section-eyebrow">A new reason to smile</span>
            <h2 className="section-title">Daily Love Quote</h2>
          </div>
          <DailyQuote />
        </section>

        {/* ══ MEMORIES ══ */}
        <section id="memories-section" className="reveal" style={{ padding: '5rem 1.5rem', maxWidth: '900px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-eyebrow">Everything we built through a screen</span>
            <h2 className="section-title">Our Little World</h2>
          </div>
          <div className="memory-grid">
            {MEMORIES.map((m, i) => (
              <div key={i} className="memory-card" style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="memory-card-inner">
                  <div className="memory-emoji">{m.emoji}</div>
                  <div className="memory-title">{m.title}</div>
                  <div className="memory-desc">{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══ REASONS ══ */}
        <section id="reasons-section" className="reveal" style={{ padding: '5rem 1.5rem', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <div className="section-header">
            <span className="section-eyebrow">Ask me as many times as you want</span>
            <h2 className="section-title">Why You</h2>
          </div>
          <Reasons />
        </section>

        {/* ══ OPEN WHEN ══ */}
        <section id="openwhen-section" className="reveal" style={{ padding: '5rem 1.5rem', maxWidth: '900px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-eyebrow">For the days I cannot be there in person</span>
            <h2 className="section-title">Open When…</h2>
          </div>
          <p className="section-lead">
            Eight sealed letters. Do not read them all at once — save them for when you actually need one.
          </p>
          <OpenWhen />
        </section>

        {/* ══ GAMES ══ */}
        <section id="games-section" className="reveal" style={{ padding: '5rem 1.5rem', maxWidth: '700px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-eyebrow">✨ for the nights we are both bored ✨</span>
            <h2 className="section-title">Secret Hideout 🎮</h2>
          </div>
          <div className="game-trigger">
            <span>💗</span>
            <span>click the logo 5 times for a secret</span>
            <span>💗</span>
          </div>
          <div className="game-section glass-card">
            <div className="game-tabs">
              {[
                { id: 'memory', label: '💝 Match Cards' },
                { id: 'catch', label: '🌸 Catch Hearts' },
                { id: 'word', label: '💌 Love Words' },
              ].map(tab => (
                <button
                  key={tab.id}
                  className={`game-tab ${activeGame === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveGame(tab.id)}
                  id={`tab-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            {activeGame === 'memory' && <MemoryMatchGame />}
            {activeGame === 'catch' && <HeartCatchGame />}
            {activeGame === 'word' && <WordGame />}
          </div>
        </section>

        {/* ══ LOVE LETTER ══ */}
        <section id="letter-section" className="reveal" style={{ padding: '5rem 1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-eyebrow">Written the day after you said yes</span>
            <h2 className="section-title">A Letter For You</h2>
          </div>
          <div className="letter-section">
            <div className="glass-card letter-card">
              <p className="letter-body">{`Lauren,

Yesterday, you said yes.

I have read that message back more times than I am willing to admit. It still does not feel real, in the best possible way.

Here is the part I keep thinking about. I have never held your hand. I have never seen you walk into a room. Almost everything I know about you, I know in text — words typed out, sent, and waited on. And that was enough. You still became the best part of every single day, through a keyboard and a signal and a lot of hours that should have been sleep.

We have called exactly once. I have replayed it more than I would admit. But if I am honest, it was never the call that did it — it was the messages. Anyone can be good company for one hour on the phone. You showed up in my notifications every single day, for weeks, with nothing making you. That is the part that actually meant something.

We did not get the easy version of this. There was no crowded room, no mutual friend, no lucky accident. Just two people who kept choosing to show up for each other with absolutely nothing forcing them to. That is the part nobody tells you about meeting someone online: it is all choice. Every message is a decision. And you kept deciding, every day, and so did I, until "talking to you" quietly turned into "missing you" and I ran out of ways to pretend otherwise.

So I asked. And you said yes.

I am not going to pretend the distance is nothing. Some nights it is going to be loud. There will be days where a message is not enough and I will want to reach through the screen and I will not be able to. I know that. I am signing up for it anyway, with both eyes open, because being far from you is still better than being close to anyone else.

And one day the screen goes away. One day it is a door, an airport, an actual hug that lasts too long and still not long enough. I am not rushing it. I just know it is coming, and I intend to be worth the wait.

Until then: you are my girlfriend. My girlfriend. I am going to keep saying it until it stops making me smile like an idiot, which means I will be saying it forever.

Thank you for saying yes. Thank you for picking the harder version of love on purpose.

Yours — actually yours now,`}</p>
              <div className="letter-sig">Your boyfriend 💗</div>
              <div className="letter-ps">P.S. — I built this in one day because I could not sit still. Sorry not sorry.</div>
            </div>
          </div>
        </section>

        {/* ══ COUNTDOWN ══ */}
        <section id="countdown-section" className="reveal" style={{ padding: '5rem 1.5rem', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <div className="section-header">
            <span className="section-eyebrow">Counting up, not down</span>
            <h2 className="section-title">Us, In Time 💫</h2>
          </div>
          <Countdown />
        </section>

        {/* ══ FOOTER ══ */}
        <footer className="footer">
          Made with 💖 for Lauren — day {day}, and counting.<br />
          <span style={{ opacity: 0.6, fontSize: '0.85rem' }}>Different time zones. Same person. 🌍</span>
        </footer>
      </div>
    </div>
  )
}
