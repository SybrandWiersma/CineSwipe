import './GroupStyle.css';
import { useNavigate, useParams } from 'react-router-dom';

export default function GroupPage() {
  const navigate = useNavigate();
  const { groepscode } = useParams<{ groepscode: string }>();

  const handleBack = () => navigate(-1);
  const handleSettings = () => alert('Instellingen geopend!');
  const handleDeelnemers = () => navigate(`/group-page/${encodeURIComponent(groepscode ?? '')}/members`);
  const handleSwipePagina = () => navigate('/movies');
  const handleHistory = () => alert('Historie bekijken');

  return (
    <div className="group-container">
      <div className="group-top-row">
        <button className="group-icon-button" onClick={handleBack}>
          <img src="/icons/arrow-left.svg" alt="Back" />
        </button>
        <button className="group-icon-button" onClick={handleSettings}>
          <img src="/icons/kog.svg" alt="Settings" />
        </button>
      </div>

      <div className="group-header">
        <img src="/icons/user-circle.svg" alt="user icon" className="group-icon" />
        <span className="group-name-display">#{groepscode}</span>
      </div>

      <div className="group-create-content">
        <button className="group-button" onClick={handleDeelnemers}>
          Deelnemers bekijken
        </button>
        <button className="group-button" onClick={handleSwipePagina}>
          Ga naar swipepagina
        </button>
        <button className="group-button" onClick={handleHistory}>
          Historie bekijken
        </button>
      </div>
    </div>
  );
}
