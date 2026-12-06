import { useEffect, useState } from "react"
import graphics from "../data/graphics.json"
import graphic1 from "../assets/graphic_1.png"
import graphic2 from "../assets/graphic_2.png"
import graphic3 from "../assets/graphic_3.png"
import graphic4 from "../assets/graphic_4.png"
import graphic5 from "../assets/graphic_5.png"
import graphic6 from "../assets/graphic_6.png"
import graphic7 from "../assets/graphic_7.png"
import graphic8 from "../assets/graphic_8.gif"
import background2 from "../assets/background2.png"
import HomeButton from "./HomeButton"
import "./Graphics.css"

const assets = { "graphic_1.png": graphic1, "graphic_2.png": graphic2,
  "graphic_3.png": graphic3, "graphic_4.png": graphic4, "graphic_5.png": graphic5,
  "graphic_6.png": graphic6, "graphic_7.png": graphic7, "graphic_8.gif": graphic8 }

export default function Graphics() {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(document.hidden)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [animationAllowed, setAnimationAllowed] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const playing = !hovered && !focused && !reducedMotion && !hidden
  const graphic = graphics[index]
  const animated = graphic.file.endsWith(".gif")

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMotion = () => { setReducedMotion(media.matches); setAnimationAllowed(!media.matches) }
    const onVisibility = () => setHidden(document.hidden)
    media.addEventListener("change", onMotion)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      media.removeEventListener("change", onMotion)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % graphics.length), 5000)
    return () => window.clearInterval(timer)
  }, [playing])

  const move = delta => setIndex(current => (current + delta + graphics.length) % graphics.length)

  return (
    <>
      <main className="graphics-section" style={{ backgroundImage: `url(${background2})` }}>
        <div className="graphics-container">
          <h1 id="graphics-heading">Graphics</h1>
          <p className="graphics-intro">A selection of my graphic designs.</p>
          <section className="graphics-carousel" aria-roledescription="carousel" aria-labelledby="graphics-heading"
            onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
            onKeyDown={event => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault()
                move(event.key === "ArrowLeft" ? -1 : 1)
              }
            }}>
            <figure id="graphics-slide" className="graphics-slide" role="group" aria-roledescription="slide"
              aria-label={`${index + 1} of ${graphics.length}`}>
              <div className="graphics-image-frame">
                {animated && !animationAllowed ? (
                  <button type="button" onClick={() => setAnimationAllowed(true)}>Play animated design</button>
                ) : <img src={assets[graphic.file]} alt={graphic.alt} />}
              </div>

            </figure>
            <div className="graphics-navigation">
              <button type="button" aria-label="Previous graphic" aria-controls="graphics-slide" onClick={() => move(-1)}>←</button>
              <p aria-live={playing ? "off" : "polite"} aria-atomic="true">{index + 1} / {graphics.length}</p>
              <button type="button" aria-label="Next graphic" aria-controls="graphics-slide" onClick={() => move(1)}>→</button>
            </div>
            {animated && animationAllowed && <button className="graphics-animation-toggle" type="button" onClick={() => setAnimationAllowed(false)}>Hide animation</button>}
          </section>
        </div>
      </main>
      <HomeButton />
    </>
  )
}
