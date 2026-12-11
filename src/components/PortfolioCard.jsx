const PortfolioCard = ({ item, type }) => {
    const CardElement = item.url ? 'a' : 'article'
    const linkProps = item.url
        ? { href: item.url, target: '_blank', rel: 'noreferrer' }
        : {}

    return (
        <CardElement className="portfolio-card" {...linkProps}>
            <div className="card-image">
                <span aria-hidden="true">{type.toUpperCase()} IMAGE</span>
                <img
                    src={item.image}
                    alt={item.imageAlt || ''}
                    onError={(event) => { event.currentTarget.style.display = 'none' }}
                />
            </div>
            <div className="card-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
            </div>
            <ul className="card-tags" aria-label={`${item.title} 태그`}>
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
        </CardElement>
    )
}

export default PortfolioCard
