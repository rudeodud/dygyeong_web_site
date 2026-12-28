import { useEffect, useState } from "react"
import ShareButton from "./ShareButton"
import "./CSS/Overview.css"
import { articles, projects } from "../data/content"
import PortfolioCard from "./PortfolioCard"

const shareableCards = [...projects, ...articles]
const portfolioTags = ['전체', ...new Set(shareableCards.flatMap((item) => item.tags))]

function readLocation() {
    const url = new URL(window.location.href)
    const tag = url.searchParams.get('tag')
    const card = shareableCards.find((item) => item.id === url.hash.slice(1))
    const valid = portfolioTags.includes(tag) && (!card || card.tags.includes(tag))
    return { selectedTag: valid ? tag : '전체', linkedCard: card }
}

const Overview = ({ techStack }) => {
    const [{ selectedTag, linkedCard }, setLocation] = useState(readLocation)

    const selectTag = (tag) => {
        if (tag === selectedTag) return
        const url = new URL(window.location.href)
        if (tag === '전체') url.searchParams.delete('tag')
        else url.searchParams.set('tag', tag)
        url.hash = 'projects'
        window.history.pushState(null, '', url)
        setLocation(readLocation())
    }

    useEffect(() => {
        const syncLocation = () => setLocation(readLocation())
        window.addEventListener('popstate', syncLocation)
        window.addEventListener('hashchange', syncLocation)
        return () => {
            window.removeEventListener('popstate', syncLocation)
            window.removeEventListener('hashchange', syncLocation)
        }
    }, [])

    useEffect(() => {
        if (!linkedCard) return
        const card = document.getElementById(linkedCard.id)
        card?.focus({ preventScroll: true })
        card?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }, [linkedCard])
    const filteredProjects = selectedTag === '전체'
        ? projects
        : projects.filter((project) => project.tags.includes(selectedTag))
    const filteredArticles = selectedTag === '전체'
        ? articles
        : articles.filter((article) => article.tags.includes(selectedTag))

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
                    <p className="english-name">Gyeong dea young</p>
                    <p className="profile-intro">
                        Cloud/DevOps Engineer
                    </p>
                </div>

                <div className="profile-meta">
                    <div><span aria-hidden="true">◆</span><p><small>Interest</small>Cloud Engineering</p></div>
                    <div><span aria-hidden="true">◇</span><p><small>Interest</small>DevOps &amp; Automation</p></div>
                </div>

                <div className="profile-links" aria-label="외부 링크와 연락처">
                    <a href="https://github.com/rudeodud" target="_blank" rel="noreferrer">
                        <svg className="profile-link-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M12 .7A11.3 11.3 0 0 0 8.4 22.8c.6.1.8-.3.8-.6v-2.2c-3.4.7-4.1-1.4-4.1-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6A4.7 4.7 0 0 1 5.8 8.4c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.7 11.7 0 0 1 6.2 0C17.9 4.8 19 5.1 19 5.1c.6 1.7.2 3 .1 3.3a4.7 4.7 0 0 1 1.3 3.3c0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.3 11.3 0 0 0 12 .7Z" />
                        </svg>
                        <span>github.com/rudeodud</span>
                    </a>
                    <a href="https://velog.io/@rudeodud/posts" target="_blank" rel="noreferrer">
                        <svg className="profile-link-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" />
                            <path d="M6.7 7h3.1l2.3 6.6L14.6 7h2.9l-4.1 10h-2.8L6.7 7Z" fill="var(--background)" />
                        </svg>
                        <span>velog.io/@rudeodud</span>
                    </a>
                    <a href="mailto:ssieo1569@gmail.com">
                        <svg className="profile-link-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                            <path d="m4.5 7 7.5 6 7.5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>ssieo1569@gmail.com</span>
                    </a>
                </div>

                <section className="profile-certifications" aria-labelledby="certifications-title">
                    <h2 id="certifications-title">Certifications</h2>
                    <ul>
                        <li><span aria-hidden="true">✓</span>정보기기운용기능사</li>
                        <li><span aria-hidden="true">✓</span>HSK 2급</li>
                    </ul>
                </section>

                <div className="profile-note">
                    <span>Profile image</span>
                    <code>public/profile.jpg</code>
                </div>
            </aside>

            <div className="profile-content">
                <div className="section-divider" aria-hidden="true"></div>

                <section className="content-card" id="tech">
                    <div className="section-title">
                        <div>
                            <span>My toolkit</span>
                            <h2>SKILLS</h2>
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

                <div className="content-search" aria-label="프로젝트와 아티클 태그 검색">
                    <span>태그로 전체 검색</span>
                    <div className="tag-filter">
                        {portfolioTags.map((tag) => (
                            <button
                                key={tag}
                                type="button"
                                className={selectedTag === tag ? 'active' : ''}
                                aria-pressed={selectedTag === tag}
                                onClick={() => selectTag(tag)}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                    {selectedTag !== '전체' && (
                        <ShareButton key={selectedTag} label={selectedTag + ' 태그'} target="projects" />
                    )}
                </div>

                <section className="content-card project-section" id="projects">
                    <div className="section-title">
                        <div>
                            <span>Selected work</span>
                            <h2>Projects</h2>
                        </div>
                        <span className="section-count">
                            {filteredProjects.length} {filteredProjects.length === 1 ? 'card' : 'cards'}
                        </span>
                    </div>
                    <div className="content-grid">
                        {filteredProjects.map((project) => (
                            <PortfolioCard key={project.id} item={project} type="project" />
                        ))}
                        {filteredProjects.length === 0 && (
                            <p className="empty-result">해당 태그의 프로젝트가 없습니다.</p>
                        )}
                    </div>
                </section>

                <div className="section-divider" aria-hidden="true"></div>

                <section className="content-card project-section articles-section" id="articles">
                    <div className="section-title">
                        <div>
                            <span>Writing</span>
                            <h2>Articles</h2>
                        </div>
                        <span className="section-count">
                            {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
                        </span>
                    </div>
                    <div className="content-grid">
                        {filteredArticles.map((article) => (
                            <PortfolioCard key={article.id} item={article} type="article" />
                        ))}
                        {filteredArticles.length === 0 && (
                            <p className="empty-result">해당 태그의 아티클이 없습니다.</p>
                        )}
                    </div>
                </section>

            </div>
        </main>
    );
}

export default Overview;
