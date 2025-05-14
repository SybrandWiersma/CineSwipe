import './GroupPage.css'


export default function GroupPage(){
    return (
        <div style={{width: "300px", height: "500px", position: "relative", margin: "0 auto", overflow: "hidden"}}>
            <h3>Groepsnaam</h3>
            <div style={{display: "block"}}>
                <button id="back-button" onClick={() => {alert('Button clicked!')}}>
                    <img className="back-button-hover" src="../public/🦆 icon _arrow left_.png"/>
                </button>
            </div>
        </div>
    );
}