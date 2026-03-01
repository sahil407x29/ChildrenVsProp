// import { useState } from 'react';
// import AppleBasket from './AppleBasket.jsx';
// import Button from './Button.jsx';
// import LeftArrow from "url:../assets/images/left-arrow.png";
// import RightArrow from "url:../assets/images/right-arrow.png";
// import {createRoot} from 'react-dom/client'

// const root = createRoot(document.querySelector('#root'))


// let RightApples = 0;
// const TotalApples = 10;
// let LeftApples = TotalApples- RightApples;
// const leftClickHandler = ()=> {
//     if(RightApples>0){
//         RightApples--;
//         LeftApples++
//         root.render(<AppleCounter/>)
//     }
//    }

//    const RightClickHandler = ()=> {
//     if(LeftApples>0){
//         RightApples++;
//         LeftApples--
//         root.render(<AppleCounter/>)
//     }
//    }
// const AppleCounter = () => {
   
//     return (
//         <section>
//             <AppleBasket  basketName={'basket1'} appleCount={LeftApples}/>
//             {/* <AppleBasket basketName='basket2' appleCount ={0}/>  */}
//             <Button title={"left arrow"} ClickHandler={leftClickHandler} image={LeftArrow}/>
            
//             <Button title={"right-arrow"} ClickHandler={RightClickHandler} image={RightArrow}/>
//             <AppleBasket basketName={'basket2'} appleCount ={RightApples}/>
//         </section>
//     )
// }

// export default AppleCounter;