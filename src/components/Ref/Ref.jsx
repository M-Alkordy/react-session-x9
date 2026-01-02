import { useRef, useState } from "react"

const Ref = () => {
    const [count , setCount] = useState(0)
    let name = ""
    // const name = useRef("")
    // let count = 0
    // const count = useRef(0)
    const paragraph = useRef(null)
    console.log(paragraph.current)

    const sendData = (event) => {
        event.preventDefault()
        console.log(name)
    }
    return (
        <div>
            <form onSubmit={(event)=>sendData(event)}>
                <input type="text" onChange={(event) => name = event.target.value} />
                <input type="submit" value="send" />
            </form>
            <button onClick={() => {setCount(count+1)
                console.log(count)
            }}>increment</button>
            <button onClick={() => {console.log(paragraph.current)}}>click</button>
            <p ref={paragraph}>hello world</p>
        </div>
    )
}

export default Ref
