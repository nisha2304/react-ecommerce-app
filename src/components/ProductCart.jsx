const ProductCart = ({product,cart,setCart}) =>{

    const addToCart =()=>{
        setCart([...cart,product])
    };

    return(
        <div className="cart">
            <img src={product.image} alt="product"/>
            <h4>{product.title}</h4>
            <p>{product.price}</p>

            <button onClick={addToCart}>
                Add to cart
            </button>
        </div>
    )
}
export default ProductCart;