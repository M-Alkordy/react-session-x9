import { useState } from "react"

const State = ({changeCount}) => {
    
    // let count = 0
    function increment() {
        changeCount((prev)=> prev +1)
    }

    return (
        <div>
            <button onClick={() => increment()}>increment</button>
        </div>
    )
}

export default State
