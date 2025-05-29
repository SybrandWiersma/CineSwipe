import React, { useState } from 'react';
import './GroupPage.css';
import { useNavigate } from 'react-router-dom';

const GroupJoinPage: React.FC = () => {
  const navigate = useNavigate();
  const [groupCode, setGroupCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (groupCode.length < 8) {
      alert('Groepscode moet minimaal 8 karakters zijn.');
      return;
    }

    // TODO: validate or send code to backend
    navigate('/group-page?groepscode=' + encodeURIComponent(groupCode));
  };

  return (
    <div className="container-div">
      <h3>Groep deelnemen</h3>

      <div style={{ display: 'block' }}>
        <button
          id="back-button"
          onClick={() => navigate(-1)}
        >
          <img
            className="back-button-hover"
            src="../../../public/🦆%20icon%20_arrow%20left_.png"
            alt="back btn"
          />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'block' }}>
          <input
            id="groepscode-input"
            value={groupCode}
            onChange={(e) => setGroupCode(e.target.value)}
            onInvalid={(e) =>
              (e.target as HTMLInputElement).setCustomValidity(
                'Vul een groepscode in van 8-16 karakters'
              )
            }
            onInput={(e) =>
              (e.target as HTMLInputElement).setCustomValidity('')
            }
            maxLength={16}
            required
            placeholder="Groepscode"
            name="groepscode"
          />
        </div>

        <div>
          <input id="input-submit" type="submit" value="Join" />
        </div>
      </form>
    </div>
  );
};

export default GroupJoinPage;
