import './GroupStyle.css'
import { useNavigate, useSearchParams } from 'react-router-dom';


function deelnemersOverzicht() {
    alert('Deelnemers button clicked!')
}

function swipePagina() {
    alert('swipe pagina button clicked!')
}

function history() {
    alert('History button clicked!')
}

export default function GroupPage(){
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    var groupcode = searchParams.get("groepscode") ?? 0;

    return (
        <div className="container-div">
            <h3>Groeppagina</h3>
            <div style={{display: "block"}}>
                <button id="back-button"  onClick={() => navigate(-2)}>
                    <img className="back-button-hover" src="../../../public/🦆%20icon%20_arrow%20left_.png"/>
                </button>
                <button id="settings-button" onClick={() => {alert('Button clicked!')}}>
                    <img className="back-button-hover" src="../../../public/🦆%20icon%20_cog_.png"/>
                </button>
                <p style={{float: "right", color: "red"}}>#{groupcode}</p>

            </div>
            <button id="grouppage-btn" onClick={deelnemersOverzicht}>Deelnemers bekijken</button>
            <button id='grouppage-btn' onClick={swipePagina}>Ga naar swipepagina</button>
            <button id='grouppage-btn' onClick={history}>Historie bekijken</button>
        </div>
    );
}