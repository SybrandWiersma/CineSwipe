
import './GroupPage.css'

function handleSubmit(event : any) {
    var groepscode = new FormData(event.target).get("groepscode");
    alert('groepscode gesubmit: ' + groepscode);
}

export default function GroupJoinPage(){

    return (
        <div className="container-div">
            <h3>Groep deelnemen</h3>
            <div style={{display: "block"}}>
                <button id="back-button" onClick={() => {alert('Button clicked!')}}>
                    <img className="back-button-hover" src="../public/🦆 icon _arrow left_.png" alt="back btn"/>
                </button>
            </div>
            <form onSubmit={handleSubmit}>
                <div style={{display: "block"}}>
                    <input id='groepscode-input' onInvalid={e => (e.target as HTMLInputElement).setCustomValidity('Vul een groepscode in van 8-16 karakters')}
                           maxLength={16} onInput={e => (e.target as HTMLInputElement).setCustomValidity('')} required={true} placeholder={"Groepscode"}  name={"groepscode"}></input>
                </div>
            <div>
                <input id="input-submit" type="submit" value="Join"/>
            </div>
            </form>
        </div>
    );
}