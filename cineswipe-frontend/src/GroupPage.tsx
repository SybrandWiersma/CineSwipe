import './GroupPage.css'


export default function GroupPage(){
    return (
        <div className="container-div">
            <h3>Groeppagina</h3>
            <div style={{display: "block"}}>
                <button id="back-button" onClick={() => {alert('Button clicked!')}}>
                    <img className="back-button-hover" src="../public/🦆 icon _arrow left_.png"/>
                </button>
                <span style={{float: "right", fontSize: '20pt'}} >&#x2741;</span>
                <h3 style={{float: "right"}}>1231233</h3>


            </div>
            <button id="grouppage-btn">Deelnemers bekijken</button>
            <button id='grouppage-btn'>Ga naar swipepagina</button>
            <button id='grouppage-btn'>Historie bekijken</button>
        </div>
    );
}