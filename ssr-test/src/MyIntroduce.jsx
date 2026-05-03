import { useState } from "react"

const MyIntroduce =  () => {

    const [count, setCount] = useState(0)

    const setCount = () =>{
        count + 1
    }

    return(
        <>
        <h1>自己紹介</h1>
        <p>田中太郎</p>
        <p>田中太郎</p>
        <button onClick={() => setCount(count + 1)}>クリック:{count}</button>
        </>
    )
}
export default MyIntroduce;