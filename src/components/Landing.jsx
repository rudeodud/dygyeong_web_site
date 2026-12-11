import { useEffect, useState } from "react"
import "./CSS/Landing.css"

const typedMessage = "안녕하세요.\n저는 경대영입니다 :)"

const Landing = () => {
    const [typedText, setTypedText] = useState("")

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

        if (prefersReducedMotion) {
            setTypedText(typedMessage)
            return undefined
        }

        let currentIndex = 0
        const typingTimer = window.setInterval(() => {
            currentIndex += 1
            setTypedText(typedMessage.slice(0, currentIndex))

            if (currentIndex >= typedMessage.length) {
                window.clearInterval(typingTimer)
            }
        }, 115)

        return () => window.clearInterval(typingTimer)
    }, [])

    return (
        <section className="landing" id="home">
            <div className="landing-grid">
                <div className="landing-copy">
                    <p className="landing-eyebrow">Cloud Engineer · DevOps</p>
                    <h1 aria-label="안녕하세요. 저는 경대영입니다 :)">
                        <span className="typing-slot" aria-hidden="true">
                            <span className="typed-text">{typedText}</span>
                            <span className="typing-caret"></span>
                        </span>
                    </h1>
                    <p className="landing-description">
                        안정적인 클라우드 인프라와 더 나은 배포 환경을 고민하며,
                        운영을 이해하는 엔지니어를 향해 배우고 있습니다.
                    </p>
                    <a className="landing-button" href="#overview">소개 보기</a>
                </div>

                <div className="landing-visual">
                    <div className="landing-photo-frame">
                        <div className="landing-photo-placeholder" aria-hidden="true">
                            <strong>DY</strong>
                            <span>PROFILE PHOTO</span>
                        </div>
                        <img
                            src="/profile.jpg"
                            alt="경대영 프로필"
                            onError={(event) => { event.currentTarget.style.display = 'none' }}
                        />
                    </div>
                    <div className="landing-photo-meta">
                        <span>01</span>
                        <p>Dea young gyeong</p>
                        <span>PORTFOLIO</span>
                    </div>
                </div>
            </div>

            <a className="scroll-hint" href="#overview">
                <span></span>
                SCROLL TO PROFILE
            </a>
        </section>
    )
}

export default Landing
