import "./CSS/Header.css"

const Header = ({ theme, onThemeToggle }) => {
    const isDarkTheme = theme === 'dark'

    return(
        <header className="site-header">
            <div className="header-inner">
                <button className="menu-button" type="button" aria-label="메뉴 열기">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <a className="site-brand" href="#home" aria-label="페이지 처음으로 이동">
                    <strong>dygyeong</strong>
                </a>
                <span className="header-path">/ portfolio</span>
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
        </header>
    );
};

export default Header;
