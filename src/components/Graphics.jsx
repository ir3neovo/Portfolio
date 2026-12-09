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
import graphic9 from "../assets/graphic_9.png"
import graphic10 from "../assets/graphic_10.png"
import graphic11 from "../assets/graphic_11.png"
import graphic12 from "../assets/graphic_12.png"
import graphic13 from "../assets/graphic_13.png"
import background2 from "../assets/background2.png"
import HomeButton from "./HomeButton"
import "./Graphics.css"

const assets = { "graphic_1.png": graphic1, "graphic_2.png": graphic2,
  "graphic_3.png": graphic3, "graphic_4.png": graphic4, "graphic_5.png": graphic5,
  "graphic_6.png": graphic6, "graphic_7.png": graphic7, "graphic_8.gif": graphic8,
  "graphic_9.png": graphic9, "graphic_10.png": graphic10,
  "graphic_11.png": graphic11, "graphic_12.png": graphic12,
  "graphic_13.png": graphic13 }

export default function Graphics() {
  const [animationAllowed, setAnimationAllowed] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMotion = () => setAnimationAllowed(!media.matches)
    media.addEventListener("change", onMotion)
    return () => media.removeEventListener("change", onMotion)
  }, [])

  return (
    <>
      <main className="graphics-section" style={{ backgroundImage: `url(${background2})` }}>
        <div className="graphics-container">
          <h1 id="graphics-heading">Graphics</h1>
          <p className="graphics-intro">A selection of my graphic designs.</p>
          <div className="graphics-grid" aria-labelledby="graphics-heading">
            {graphics.map((graphic, index) => {
              const animated = graphic.file.endsWith(".gif")
              return (
                <figure className="graphic-card" key={graphic.id}>
                  {animated && !animationAllowed ? (
                    <div className="graphic-animation-placeholder">
                      <button type="button" onClick={() => setAnimationAllowed(true)}>Play animated design</button>
                    </div>
                  ) : (
                    <img src={assets[graphic.file]} alt={graphic.alt}
                      loading={index < 3 ? "eager" : "lazy"} decoding="async" />
                  )}
                  {animated && animationAllowed && (
                    <button className="graphic-animation-toggle" type="button" onClick={() => setAnimationAllowed(false)}>Hide animation</button>
                  )}
                </figure>
              )
            })}
          </div>
        </div>
      </main>
      <HomeButton />
    </>
  )
}
