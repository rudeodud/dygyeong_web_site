import "./CSS/Nav.css"

const Nav = () => {
    return(
        <nav className="profile-nav" aria-label="포트폴리오 메뉴">
            <div className="nav-inner">
                <a className="active" href="#home"><span aria-hidden="true">⌂</span> Home</a>
                <a href="#overview"><span aria-hidden="true">▣</span> Overview</a>
                <a href="#tech"><span aria-hidden="true">⌘</span> Tech Stack</a>
                <a href="#projects"><span aria-hidden="true">▦</span> Projects</a>
                <a href="#articles"><span aria-hidden="true">▤</span> Articles</a>
            </div>
        </nav>
    );
};

export default Nav;
