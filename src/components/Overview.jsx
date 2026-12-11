import "./CSS/Overview.css"

const projects = Array.from({ length: 9 }, (_, index) => ({
    number: String(index + 1).padStart(2, '0'),
    title: `Project ${String(index + 1).padStart(2, '0')}`,
}))

const Overview = ({ techStack }) => {
    return(
        <main className="profile-layout" id="overview">
            <aside className="profile-sidebar">
                <div className="profile-photo">
                    <div className="photo-placeholder" aria-hidden="true">
                        <strong>DY</strong>
                        <span>PROFILE</span>
                    </div>
                    <img
                        src="/profile.jpg"
                        alt="경대영 프로필"
                        onError={(event) => { event.currentTarget.style.display = 'none' }}
                    />
                </div>

                <div className="profile-identity">
                    <h1>경대영</h1>
                    <p className="english-name">Dea young gyeong</p>
                    <p className="profile-intro">
                        Cloud Engineer와 DevOps를 지향하며 안정적인 인프라와 효율적인 운영을 공부합니다.
                    </p>
                </div>

                <div className="profile-meta">
                    <div><span aria-hidden="true">◆</span><p><small>Interest</small>Cloud Engineering</p></div>
                    <div><span aria-hidden="true">◇</span><p><small>Interest</small>DevOps &amp; Automation</p></div>
                </div>

                <div className="profile-note">
                    <span>Profile image</span>
                    <code>public/profile.jpg</code>
                </div>
            </aside>

            <div className="profile-content">
                <section className="content-card readme-card">
                    <div className="card-header">
                        <span>dygyeong</span>
                        <span>/</span>
                        <strong>README.md</strong>
                    </div>
                    <div className="readme-body">
                        <p className="hello">안녕하세요! <span aria-hidden="true">👋</span></p>
                        <h2>클라우드와 운영을 함께 이해하는<br />엔지니어를 향해 배우고 있습니다.</h2>
                        <p>
                            작은 개선이 더 안정적인 서비스와 더 나은 개발 경험으로 이어진다고 생각합니다.
                        </p>
                    </div>
                </section>

                <div className="section-divider" aria-hidden="true"></div>

                <section className="content-card" id="tech">
                    <div className="section-title">
                        <div>
                            <span>My toolkit</span>
                            <h2>Skills</h2>
                        </div>
                        <span className="section-count">{techStack.length} groups</span>
                    </div>
                    <div className="tech-list">
                        {techStack.map((group) => (
                            <article key={group.category}>
                                <div className="timeline-dot" aria-hidden="true"></div>
                                <h3>{group.category}</h3>
                                <ul>
                                    {group.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </article>
                        ))}
                    </div>
                </section>

                <div className="section-divider" aria-hidden="true"></div>

                <section className="content-card project-section" id="projects">
                    <div className="section-title">
                        <div>
                            <span>Selected work</span>
                            <h2>Projects</h2>
                        </div>
                        <span className="section-count">9 cards</span>
                    </div>
                    <div className="project-grid">
                        {projects.map((project) => (
                            <article key={project.number}>
                                <div className="project-number">{project.number}</div>
                                <div className="project-body">
                                    <h3>{project.title}</h3>
                                    <p>프로젝트 설명을 추가해주세요.</p>
                                </div>
                                <span className="project-status">준비 중</span>
                            </article>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}

export default Overview;
