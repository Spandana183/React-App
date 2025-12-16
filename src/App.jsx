//data destructuring

export default function App({props}) {
   return (

      <div className='card'>

         <div className='head'>
            <h2>{props.item.RecepieName}</h2>
            <time>{props.item.Time}</time>
         </div>


         <div className='details'>
            <div>
               <p>{props.item.Serving}</p>
               <p>{props.item.Difficult}</p>
               <p>{props.item.Type}</p>
            </div>
            <img className="logo" src={props.item.image} alt="" />
         </div>
               


         <div className='foot'>
            <h4>{props.item.Owner}</h4>
         </div>

      </div>
   );
}