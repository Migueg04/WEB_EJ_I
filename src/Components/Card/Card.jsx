import "./Card.css"

export const Card = ({productName, productPrice, productDescription, image}) => {

    return (
        <div className="card">
            <img src={image} alt="" />
            <h1>{productName}</h1>
            <h2>{productPrice}</h2>
            <p>{productDescription}</p>
        </div>
    )
}