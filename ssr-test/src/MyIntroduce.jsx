import { useState } from "react"

const MyIntroduce =  ({ serverData }) => {

    const [count, setCount] = useState(0)

    

    return(
        <>
        <h1>自己紹介</h1>
        <p>田中太郎</p>
        <p>{serverData}</p>
        <button onClick={() => setCount(count + 1)}>クリック:{count}</button>
        </>
    )
}
export default MyIntroduce;