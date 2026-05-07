import { useState } from 'react';
import '../pages/Group/GroupStyle.css'; // stijlen worden hergebruikt
import './GroupSettingsForm.css';

export type GroupSettings = {
  groupSize: number;
  allow18Plus: boolean;
  filters: any; // typelater uitbreidbaar
};

type Props = {
  initialValues?: GroupSettings;
  onChange?: (values: GroupSettings) => void;
};

export default function GroupSettingsForm({ initialValues, onChange }: Props) {
  const [groupSize, setGroupSize] = useState(initialValues?.groupSize ?? 10);
  const [allow18Plus, setAllow18Plus] = useState(initialValues?.allow18Plus ?? false);
  const [filters, setFilters] = useState<any>(initialValues?.filters ?? {});
  const [showFilters, setShowFilters] = useState(false);

  const emitChange = () => {
    const updated: GroupSettings = {
      groupSize,
      allow18Plus,
      filters,
    };
    onChange?.(updated);
  };

  const adjustSize = (delta: number) => {
    const newSize = Math.max(2, Math.min(20, groupSize + delta));
    setGroupSize(newSize);
    emitChange();
  };

  const toggle18Plus = () => {
    setAllow18Plus(!allow18Plus);
    emitChange();
  };

  return (
    <>
      <div className="group-settings-form">

        <div className="group-section">
          <label>Groepsgrootte</label>
          <div className="size-adjust">
            <button type="button" onClick={() => adjustSize(-1)}>-</button>
            <span className="group-size-box">{groupSize}</span>
            <button type="button" onClick={() => adjustSize(1)}>+</button>
          </div>
        </div>

        <div className="group-section">
          <label>18+ films</label>
          <input
            type="checkbox"
            checked={allow18Plus}
            onChange={toggle18Plus}
          />
        </div>

        <button
          className="group-button"
          type="button"
          onClick={() => setShowFilters(true)}
        >
          Selecteer Filters
        </button>

      </div>

      {showFilters && (
        <div className="filter-popup">
          <div className="filter-popup-content">
            <h4>Filters instellen</h4>

            <div><strong>Genre</strong></div>
            <label><input type="radio" name="genre" /> Label</label>
            <label><input type="radio" name="genre" /> Label</label>
            <label><input type="radio" name="genre" /> Label</label>

            <div className="filter-group-label">Taal</div>
            <div className="filter-group-label">Platform</div>
            <div className="filter-group-label">Jaar</div>
            <div className="filter-group-label">Duur</div>
            <div className="filter-group-label">Beoordeling</div>

            <button onClick={() => setShowFilters(false)} className="group-button" type="button">
              Sluiten
            </button>
          </div>
        </div>
      )}
    </>
  );
}
