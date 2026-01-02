import { useEffect, useState } from "react"

const Effcect = () => {
    const [count , setCount] = useState(0)
    const [data , setData] = useState(false)
    function increment() {
        setCount((prev)=> prev +1)
    }
    const getData =() => {
        setData(!data)
    }

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then(response => response.json())
        .then(json => console.log(json))
    } , [data])

    return (
        <div>
            <p>{count}</p>
            <button onClick={() => increment()}>increment</button>
            <button onClick={() => getData()}>fetch</button>
        </div>
    )
}

export default Effcect
