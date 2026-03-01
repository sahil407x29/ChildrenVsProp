import { useState } from 'react';
import AppleBasket from './AppleBasket.jsx';
import Button from './Button.jsx';
import LeftArrow from "url:../assets/images/left-arrow.png";
import RightArrow from "url:../assets/images/right-arrow.png";


// this is Declaritive Porgramming in this we dont have to manually update the DOM and all
// the opposite of this is imperative programming which is normal vanilla JS or JQuery

const AppleCounter = () => {
    const [leftState,setLeft] = useState(10)
    const [rightState,setRight] = useState(0)
    return (
        <section>
            <AppleBasket  basketName={'basket1'} appleCount={leftState}/>
            {/* <AppleBasket basketName='basket2' appleCount ={0}/>  */}
            <Button title={"left arrow"} ClickHandler={
               () => {
                if(leftState<10)
                {
                    setLeft(left=>left+1)
                    setRight(right=>right-1)
                }
               }
            } image={LeftArrow}>
                Left arrow
                </Button>
            
            <Button title={"right-arrow"} ClickHandler={
               () => {
                if(rightState<10)
                {
                    setRight(right=>right+1)
                    setLeft(left => left-1)
                    // do not use simple addition to state if it depends on previous value of state
                    // setLeft(leftState-1)
                    //  setLeft(leftState-1)
                    // setLeft(leftState-1)
                    // as this will only update the value of state once as the 
                    // array created for state is updated after the callback function stopd
                }
               }
            } image={RightArrow}>

               Right arrow </Button>
               {/* This is how you can pass children as prop in React in between tags  */}
            <AppleBasket basketName={'basket2'} appleCount ={rightState}/>
        </section>
    )
}

export default AppleCounter;