const AppleBasket = ({appleCount,basketName}) => {
    
    //  console.log(basketName)
    return (
        
        <div className="basket-1">
        
        <h2>{basketName }</h2> 
       
        <p>{appleCount}</p>
        </div>
    )
}

export default AppleBasket;