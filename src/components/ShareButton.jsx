import { useState } from 'react'

const ShareButton = ({ label, target }) => {
    const [status, setStatus] = useState('')
    const [manualUrl, setManualUrl] = useState('')

    const copyLink = async () => {
        const url = new URL(window.location.href)
        url.hash = target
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
        <div className="card-share">
            <button type="button" onClick={copyLink} aria-label={`${label} 링크 복사`}>
                링크 복사
            </button>
            <span role="status">{status}</span>
            {manualUrl && (
                <input aria-label="공유할 주소" value={manualUrl} readOnly
                    onFocus={(event) => event.currentTarget.select()} />
            )}
        </div>
    )
}

export default ShareButton
