import ShareButton from './ShareButton'

const PortfolioCard = ({ item, type }) => {
    return (
        <article className="portfolio-card" id={item.id} tabIndex={-1}>
            <div className="card-image">
                <span aria-hidden="true">{type.toUpperCase()} IMAGE</span>
                <img
                    src={item.image}
                    alt={item.imageAlt || ''}
                    onError={(event) => { event.currentTarget.style.display = 'none' }}
                />
            </div>
            <div className="card-copy">
                <h3>
                    {item.url ? (
                        <a className="card-external-link" href={item.url} target="_blank" rel="noreferrer">
                            {item.title}
                        </a>
                    ) : item.title}
                </h3>
                <p>{item.description}</p>
            </div>
            <ul className="card-tags" aria-label={`${item.title} 태그`}>
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <ShareButton label={item.title} target={item.id} />
        </article>
    )
}

export default PortfolioCard
