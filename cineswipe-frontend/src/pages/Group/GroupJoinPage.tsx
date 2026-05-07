import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GroupStyle.css';
import { joinGroup } from '../../services/groupService';

export default function GroupJoinPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');

  const handleJoin = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const group = await joinGroup(code);
    navigate(`/group-page/${encodeURIComponent(group.join_code)}`);

  } catch (err) {
    if (err instanceof Error) {
      alert(err.message);
    }
  }
};

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      alert('Geef een geldige groepsnaam op.');
      return;
    }
    navigate(`/group-create?name=${encodeURIComponent(name)}`);
  };

  return (
    <div className="group-container">
      <div className="group-top-row">
        <button className="group-icon-button" onClick={() => navigate(-1)}>
          <img src="/icons/arrow-left.svg" alt="Back" />
        </button>
      </div>

      <h3 className="group-title">Aanmaken / Deelnemen</h3>

      <form onSubmit={handleJoin} className="group-form">
        <input
          className="group-input"
          placeholder="Groepscode"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={16}
          required
        />
        <button className="group-button" type="submit">Deelnemen</button>
      </form>

      <div className="group-separator">of</div>

      <form onSubmit={handleCreate} className="group-form">
        <input
          className="group-input"
          placeholder="Groepsnaam"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
          required
        />
        <button className="group-button" type="submit">Aanmaken</button>
      </form>
    </div>
  );
}
