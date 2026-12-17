import "./CSS/Nav.css"

const Nav = ({ theme, onThemeToggle }) => {
    const isDarkTheme = theme === 'dark'

    return(
        <nav className="profile-nav" aria-label="포트폴리오 메뉴">
            <div className="nav-inner">
                <div className="nav-links">
                    <a className="active" href="#home"><span aria-hidden="true">⌂</span> Home</a>
                    <a href="#overview"><span aria-hidden="true">▣</span> Overview</a>
                    <a href="#tech"><span aria-hidden="true">⌘</span> Tech Stack</a>
                    <a href="#projects"><span aria-hidden="true">▦</span> Projects</a>
                    <a href="#articles"><span aria-hidden="true">▤</span> Articles</a>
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
                    <span>{isDarkTheme ? 'Light' : 'Dark'}</span>
                </button>
            </div>
        </nav>
    );
};

export default Nav;
