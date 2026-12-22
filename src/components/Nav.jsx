import { useEffect, useState } from "react"
import "./CSS/Nav.css"

const navItems = [
    { id: 'home', label: 'Home', icon: <path d="M3 10.8 12 3l9 7.8V21h-6v-6H9v6H3Z" /> },
    { id: 'overview', label: 'Profile', icon: <><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20c.7-4 3-6 6.5-6s5.8 2 6.5 6" /></> },
    { id: 'tech', label: 'Skills', icon: <><path d="m8.5 8.5-4 3.5 4 3.5M15.5 8.5l4 3.5-4 3.5M14 5l-4 14" /></> },
    { id: 'projects', label: 'Projects', icon: <><rect x="3" y="4" width="7" height="7" rx="1" /><rect x="14" y="4" width="7" height="7" rx="1" /><rect x="3" y="15" width="7" height="6" rx="1" /><rect x="14" y="15" width="7" height="6" rx="1" /></> },
    { id: 'articles', label: 'Articles', icon: <><path d="M6 3h9l4 4v14H6Z" /><path d="M14 3v5h5M9 12h7M9 16h7" /></> },
]

const Nav = ({ theme, onThemeToggle }) => {
    const isDarkTheme = theme === 'dark'
    const [activeSection, setActiveSection] = useState('home')

    useEffect(() => {
        let frameId

        const updateActiveSection = () => {
            const readingLine = window.scrollY + Math.min(window.innerHeight * 0.3, 220)
            let currentSection = 'home'

            navItems.forEach(({ id }) => {
                const section = document.getElementById(id)
                const sectionTop = section
                    ? section.getBoundingClientRect().top + window.scrollY
                    : Number.POSITIVE_INFINITY
                if (sectionTop <= readingLine) currentSection = id
            })

            setActiveSection(currentSection)
        }

        const handleScroll = () => {
            window.cancelAnimationFrame(frameId)
            frameId = window.requestAnimationFrame(updateActiveSection)
        }

        updateActiveSection()
        window.addEventListener('scroll', handleScroll, { passive: true })
        window.addEventListener('resize', handleScroll)

        return () => {
            window.cancelAnimationFrame(frameId)
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleScroll)
        }
    }, [])

    return(
        <nav className="profile-nav" aria-label="포트폴리오 메뉴">
            <div className="nav-inner">
                <div className="nav-links">
                    {navItems.map(({ id, label, icon }) => (
                        <a
                            key={id}
                            className={activeSection === id ? 'active' : ''}
                            href={`#${id}`}
                            aria-current={activeSection === id ? 'page' : undefined}
                            onClick={() => setActiveSection(id)}
                        >
                            <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                                {icon}
                            </svg>
                            <span className="nav-label">{label}</span>
                        </a>
                    ))}
                </div>
                <button
                    className="theme-toggle"
                    type="button"
                    aria-label={`${isDarkTheme ? '라이트' : '다크'} 테마로 변경`}
                    aria-pressed={!isDarkTheme}
                    onClick={onThemeToggle}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        {isDarkTheme ? (
                            <>
                                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </>
                        ) : (
                            <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        )}
                    </svg>
                    <span className="theme-label">{isDarkTheme ? 'Light' : 'Dark'}</span>
                </button>
            </div>
        </nav>
    );
};

export default Nav;
