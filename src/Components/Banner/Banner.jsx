import "./Banner.css"

export const Banner = ({subtitle, title, button, cancelButton}) => {

    return (
        <div className="banner">
            <p>{subtitle}</p>
            <h1>{title}</h1>
            <button>{button}</button>
            {cancelButton && <button>{cancelButton}</button>}  {/* Condicional para mostrar el botón de cancelar solo si se proporciona la prop cancelButton */}
        </div>
    )
}