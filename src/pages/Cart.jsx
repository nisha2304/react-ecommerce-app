const Cart = ({cart,setCart}) =>{

    const removeItem =(id)=>{
        const updateCart =cart.filter(item =>item.id != id);
        setCart(updateCart);

    }
    
    return(
       <div className="container">
        <h2>Cart Items</h2>
        {
            cart.length === 0 
            ? 
            (
            <p>No items in Cart</p>
            ) 
            :
            (
                cart.map(item=>(
                    <div key={item.id} className="cart-item">
                        <h4>{item.title}</h4>
                        <button onClick={()=>removeItem(item.id)}>
                            Remove
                        </button>
                    </div>

                ))
            )
        }
       </div>
    )
}
export default Cart;