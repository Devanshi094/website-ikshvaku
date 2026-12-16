/** A card whose soft blue light follows the pointer. */
const Spotlight = ({ className = '', children, ...rest }) => {
    const move = (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    return (
        <div className={`spotlight ${className}`} onPointerMove={move} {...rest}>
            {children}
        </div>
    )
}

export default Spotlight
