import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getGroupMembers } from '../../services/groupService';
import type { GroupMember, GroupMembersResponse } from '../../services/groupService';
import './GroupStyle.css';

export default function GroupMembersPage() {
  const navigate = useNavigate();
  const { groepscode } = useParams<{ groepscode: string }>();
  const [groupName, setGroupName] = useState('');
  const [members, setMembers] = useState<GroupMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMembers = async () => {
      if (!groepscode) {
        setError('Groepscode ontbreekt.');
        setLoading(false);
        return;
      }

      try {
        const data: GroupMembersResponse = await getGroupMembers(groepscode);
        setGroupName(data.group.name);
        setMembers(data.members);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Deelnemers ophalen mislukt.');
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, [groepscode]);

  return (
    <div className="group-container">
      <div className="group-top-row">
        <button className="group-icon-button" onClick={() => navigate(-1)}>
          <img src="/icons/arrow-left.svg" alt="Back" />
        </button>
      </div>

      <div className="group-header">
        <img src="/icons/user-circle.svg" alt="user icon" className="group-icon" />
        <span className="group-name-display">{groupName || `#${groepscode}`}</span>
      </div>

      <h3 className="group-title">Deelnemers</h3>

      {loading && <div className="group-message">Laden...</div>}
      {error && <div className="group-message">{error}</div>}

      {!loading && !error && (
        <div className="group-list">
          {members.map((member) => (
            <div key={member.id} className="group-card">
              <div className="group-info">
                <img src="/icons/user-circle.svg" alt="user" className="group-icon" />
                <div>
                  <div className="group-name">
                    {member.name}
                    {member.is_owner && <span className="member-badge">Eigenaar</span>}
                  </div>
                  <div className="member-subtitle">
                    {member.is_guest ? 'Gast' : member.email}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
