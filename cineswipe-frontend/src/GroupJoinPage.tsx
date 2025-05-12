import './Movies.css'

function handleSubmit(event) {
    var groepscode = new FormData(event.target).get("groepscode");
    alert('groepscode gesubmit: ' + groepscode);
}

export default function GroupJoinPage(){

    return (
        <div style={{width: "300px", height: "500px", position: "relative", margin: "0 auto",
            overflow: "hidden"}}>
            <h3>Groep deelnemen</h3>
            <div style={{display: "block"}}><button  style={{float: "left", color: "#156976", marginTop: "0px"}}><span style={{fontSize: "20pt"}}>&larr;</span></button></div>
            <form onSubmit={handleSubmit}>
            <div style={{display: "block"}}>
                <input style={{
                    width: '85%',
                    height: '30pt',
                    fontSize: '20pt',
                    textAlign: 'center',
                    margin: '10pt',
                    padding: '5pt',
                    borderRadius: '8pt',

                }} placeholder={"Groepscode"} minLength={8} maxLength={16} name={"groepscode"}></input>
            </div>
            <div>
                <input style={{padding: '5pt' ,fontSize: '14pt',float: "right", borderRadius: '8pt', color: 'white' ,backgroundColor: '#156976'}} type="submit" value="Join"/>

            </div>
            </form>
        </div>
    );
}