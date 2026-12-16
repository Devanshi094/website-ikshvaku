import { SHOTS } from './shots'

/** A real product screenshot in a light browser frame. */
const Frame = ({ shot, alt, url, caption, className = '', parallax }) => (
    <figure className={className} data-parallax={parallax}>
        <div className="frame">
            <div className="frame-bar" aria-hidden="true">
                <i></i><i></i><i></i>
                {url && <span>{url}</span>}
            </div>
            <img src={SHOTS[shot]} alt={alt} loading="lazy" decoding="async" />
        </div>
        {caption && <figcaption className="text-[12.5px] text-ink/50 mt-3">{caption}</figcaption>}
    </figure>
)

export default Frame
