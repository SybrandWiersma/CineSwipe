import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../../services/axiosInstance';
import './GroupStyle.css';

type Group = {
  group_id: number;
  name: string;
  join_code: string;
  current_members: number;
  max_users: number;
};

export default function GroupOverview() {
  const [groups, setGroups] = useState<Group[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await axios.get('/group/my-groups');
        setGroups(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchGroups();
  }, []);

  const handleClick = (groupCode: string) => {
    navigate(`/group-page?groepscode=${groupCode}`);
  };

  return (
    <div className="group-container">
      <h3 className="group-title">Mijn groepen</h3>

      <div className="group-top-row" style={{ justifyContent: 'center' }}>
        <button
          className="group-button"
          onClick={() => navigate('/group-join')}
        >
          Aanmaken/Deelnemen
        </button>
      </div>

      <div className="group-list">
        {groups.map((group) => (
          <div
            key={group.group_id}
            className="group-card"
            onClick={() => handleClick(group.join_code)}
          >
            <div className="group-info">
              <img
                src="/🦆 icon _user circle_.png"
                alt="user"
                className="group-icon"
              />
              <div className="group-name">{group.name}</div>
            </div>
            <div className="group-count">
              {group.current_members}/{group.max_users}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
