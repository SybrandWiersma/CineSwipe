import { useState } from 'react';
import '../pages/Group/GroupStyle.css';

export type GroupSettings = {
  groupSize: number;
  allow18Plus: boolean;
  filters: any; // TODO: Define your filter structure
};

type Props = {
  initialValues?: GroupSettings;
  onChange?: (values: GroupSettings) => void;
};

export default function GroupSettingsForm({ initialValues, onChange }: Props) {
  const [groupSize, setGroupSize] = useState(initialValues?.groupSize ?? 10);
  const [allow18Plus, setAllow18Plus] = useState(initialValues?.allow18Plus ?? false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<any>(initialValues?.filters ?? {});

  const handleChange = () => {
    const current: GroupSettings = { groupSize, allow18Plus, filters };
    if (onChange) onChange(current);
  };

  const updateSize = (delta: number) => {
    const newSize = Math.min(20, Math.max(2, groupSize + delta));
    setGroupSize(newSize);
    handleChange();
  };

  return (
    <div className="group-settings-form">
      <div className="group-section">
        <label>Groepsgrootte</label>
        <div className="size-adjust">
          <button onClick={() => updateSize(-1)}>-</button>
          <span className="group-size-box">{groupSize}</span>
          <button onClick={() => updateSize(1)}>+</button>
        </div>
      </div>

      <div className="group-section">
        <label>18+ films</label>
        <input
          type="checkbox"
          checked={allow18Plus}
          onChange={() => {
            setAllow18Plus(!allow18Plus);
            handleChange();
          }}
        />
      </div>

      <button
        className="group-button"
        onClick={() => setShowFilters(true)}
      >
        Selecteer Filters
      </button>

      {showFilters && (
        <div className="filter-popup">
          <div className="filter-popup-content">
            <h4>Filters instellen</h4>

            {/* TODO: Dynamische filtersets per categorie */}
            <div><strong>Genre</strong></div>
            <label><input type="radio" name="genre" /> Label</label>
            <label><input type="radio" name="genre" /> Label</label>

            <div className="filter-group-label">Taal</div>
            <div className="filter-group-label">Platform</div>
            <div className="filter-group-label">Filmdduur</div>
            <div className="filter-group-label">Beoordeling</div>

            <button onClick={() => setShowFilters(false)} className="group-button">
              Sluiten
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
