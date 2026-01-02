/* import { title } from '../../style'
import reactLogo from './../../assets/react.svg' */
import './Card.css'

export default function Card ({image  , price, description , title , show , children}) {
    return (
        <>
        {
            show ? 
            <div className="card">
                <img src={image} alt="" />
                <h2 /* style={title} */>{title}</h2>
                <p>{description}</p>
                <del>{price}</del>
                {children}
            </div>
        :
            ""
        }
        </>
        
    )
}
