import { useState } from 'react'

const PortfolioCard = ({ item, type }) => {
    const [status, setStatus] = useState('')
    const [manualUrl, setManualUrl] = useState('')

    const copyLink = async () => {
        const url = new URL(window.location.href)
        url.hash = item.id
        try {
            await navigator.clipboard.writeText(url.href)
            setStatus('복사 완료')
            setManualUrl('')
        } catch {
            setStatus('주소를 직접 복사해 주세요.')
            setManualUrl(url.href)
        }
    }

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
            <div className="card-share">
                <button type="button" onClick={copyLink} aria-label={`${item.title} 링크 복사`}>
                    링크 복사
                </button>
                <span role="status">{status}</span>
                {manualUrl && (
                    <input aria-label="공유할 카드 주소" value={manualUrl} readOnly
                        onFocus={(event) => event.currentTarget.select()} />
                )}
            </div>
        </article>
    )
}

export default PortfolioCard
