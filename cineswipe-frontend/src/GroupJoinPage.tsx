
import './GroupPage.css'

function handleSubmit(event : any) {
    var groepscode = new FormData(event.target).get("groepscode");
    alert('groepscode gesubmit: ' + groepscode);
}

export default function GroupJoinPage(){

    return (
        <div style={{width: "300px", height: "500px", position: "relative", margin: "0 auto", overflow: "hidden"}}>
            <h3>Groep deelnemen</h3>
            <div style={{display: "block"}}>
                <button id="back-button" onClick={() => {alert('Button clicked!')}}>
                    <img className="back-button-hover" src="../public/🦆 icon _arrow left_.png"/>
                </button>
            </div>
            <form onSubmit={handleSubmit}>
                <div style={{display: "block"}}>
                    <input id='groepscode-input' onInvalid={e => (e.target as HTMLInputElement).setCustomValidity('Vul een groepscode in van 8-16 karakters')}
                       onInput={e => (e.target as HTMLInputElement).setCustomValidity('')} required={true} placeholder={"Groepscode"} minLength={8} maxLength={16} name={"groepscode"}></input>
                </div>
            <div>
                <input id="input-submit" type="submit" value="Join"/>
            </div>
            </form>
        </div>
    );
}