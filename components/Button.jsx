import "../App.css";
const Button = ({ ClickHandler, image, title,children}) => {
  //  console.log( <img src={String(image)} />)
  console.log(children)
  return (
    <div>
      <button
        title={title}
        
       
        onClick={(e)=> {
          ClickHandler()
          // if passing inside an event then use function Call ClickHnadler
          // if passing directly then onClick = {ClickHnadler}
          // console.log(e)
          
        }}
      ><h2>{children}</h2>
        <img className="left-arrow" src={image} alt="" />
      </button>
    </div>
    // <div>hello</div>
  );
};

// const Button = (props) => {
//  const  {title,onClick,image} = props
//   return (
//     <div>
//       <button title={title} onClick={onClick}>

//         <img className="left-arrow" src={image} alt="" />
//       </button>
//     </div>
//     // <div>hello</div>
//   );
// };

// const Button = (props) => {

//   return (
//     <div>
//       <button title={props.title} onClick={props.onClick}>

//         <img className="left-arrow" src={props.image} alt="" />
//       </button>
//     </div>
//     // <div>hello</div>
//   );
// };

export default Button;
