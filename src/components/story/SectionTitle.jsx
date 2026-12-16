/** Eyebrow, a headline that enters word by word, and an optional lede. */
const SectionTitle = ({ eyebrow, title, lede, className = '', size = 'display-md', center }) => (
    <div className={`${center ? 'text-center mx-auto' : ''} ${className}`}>
        {eyebrow && <div className="eyebrow" data-reveal>{eyebrow}</div>}
        <h2 className={`${size} mt-5 ${center ? 'mx-auto' : ''} max-w-[22ch]`} data-split>
            {title}
        </h2>
        {lede && (
            <p className={`lede mt-6 max-w-[58ch] ${center ? 'mx-auto' : ''}`} data-reveal>
                {lede}
            </p>
        )}
    </div>
)

export default SectionTitle
