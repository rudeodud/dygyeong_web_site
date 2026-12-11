import "./CSS/Header.css"

const Header = () => {
    return(
        <header className="site-header">
            <div className="header-inner">
                <button className="menu-button" type="button" aria-label="메뉴 열기">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <a className="site-brand" href="#home" aria-label="페이지 처음으로 이동">
                    <span className="brand-mark">DY</span>
                    <strong>dygyeong</strong>
                </a>
                <span className="header-path">/ portfolio</span>
            </div>
        </header>
    );
};

export default Header;
