import { useState } from "react"

const NavBar = () => {
    const [show , setShow] = useState(false)
    return (
        <>
            <nav>
                <button onClick={() => {setShow(!show)}}>show</button>
            </nav>
            <ul style={{ display : show ? "block" : "none"  }}>
                <li>home</li>
                <li>about</li>
                <li>contact</li>
            </ul>
        </>
    )
}

export default NavBar
