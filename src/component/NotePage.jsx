import UseNotes from "./Data"

function NotePage(props){
    function del(){

    }
    function mark(){
        
    }
    return(

        <div style={{border: '1px solid rgba(0, 0, 0, 0.08)', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)'}}>
            <button onClick={mark}>*</button>
            <h1>{props.title}</h1>
            <h4>{props.text}</h4>
            <button onClick={del}>Удалить заметку</button>
        </div>

    )
}
export default NotePage