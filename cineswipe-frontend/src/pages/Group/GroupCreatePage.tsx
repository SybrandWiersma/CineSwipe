import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import GroupSettingsForm, { GroupSettings } from '../../components/GroupSettingsForm';
import './GroupStyle.css';

export default function GroupCreatePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const groupName = searchParams.get('name') ?? 'Groepsnaam';

  const [settings, setSettings] = useState<GroupSettings>({
    groupSize: 10,
    allow18Plus: false,
    filters: {}
  });

  const handleCreate = () => {
    // Hier komt later de API-call naar de backend
    console.log('Groep aanmaken met:', {
      name: groupName,
      ...settings,
    });

    alert('Groep wordt aangemaakt!');
    navigate('/groups');
  };

  return (
    <div className="group-container">
      <div className="group-top-row">
        {/* <button className="group-icon-button" onClick={() => navigate(-1)}>
          <img src="../../../public/arrow-left.svg" alt="Back" />
        </button> */}
      </div>

      <div className="group-create-content">
        <img src="/🦆 icon _user circle_.png" alt="icon" className="group-icon" />
        <div className="group-name-display">{groupName}</div>

        <GroupSettingsForm initialValues={settings} onChange={setSettings} />

        <button className="group-button create-group" onClick={handleCreate}>
          <img src="../../../public/plus.svg" alt="plus" className="button-icon" />
          Maak groep aan.
        </button>
      </div>
    </div>
  );
}
