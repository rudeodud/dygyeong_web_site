const ArticleCard = ({ article }) => {
    return (
        <a
            className="article-card"
            href={article.url}
            target="_blank"
            rel="noreferrer"
        >
            <div className="article-image">
                <span aria-hidden="true">ARTICLE IMAGE</span>
                <img
                    src={article.image}
                    alt={article.imageAlt || ''}
                    onError={(event) => { event.currentTarget.style.display = 'none' }}
                />
            </div>
            <div className="article-meta">
                <span>{article.category}</span>
                {article.publishedAt && <span>{article.publishedAt}</span>}
            </div>
            <div className="article-body">
                <h3>{article.title}</h3>
            </div>
        </a>
    )
}

export default ArticleCard
