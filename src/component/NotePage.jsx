import { useState } from "react"
import UseNotes from "./Data"

function NotePage(props){
    const [imp, setImp] = useState(props.isimp)
    
    function del(){
        props.ondel(props.id)
    }
    function mark(){
            setImp(!imp)
    }

    return(

        <div style={{border: imp ?  '4px solid white' : '4px solid black', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)'}}>
            <button onClick={mark}>*</button>
            <h1 style={{color: imp ? "yellow" : "white"}}>{props.title}</h1>
            <h4>{props.text}</h4>
            <button onClick={del}>Удалить заметку</button>
        </div>

    )
}
export default NotePage