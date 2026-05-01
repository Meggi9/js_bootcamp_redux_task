import React, { useState, useEffect } from 'react';
import type { User } from '../types/user';
import { useAppDispatch } from '../hooks/redux';
import { clearSelectedUser, updateUserAddress } from '../store/usersSlice';

interface Props {
  user: User;
}

const Field: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="dialog-field">
    <span className="field-label">{label}</span>
    <span className="field-value">{value}</span>
  </div>
);

const UserDialog: React.FC<Props> = ({ user }) => {
  const dispatch = useAppDispatch();
  const [address, setAddress] = useState(user.address);

  useEffect(() => {
    setAddress(user.address);
  }, [user.address]);

  const handleSave = () => {
    dispatch(updateUserAddress({ id: user.id, address }));
    dispatch(clearSelectedUser());
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) dispatch(clearSelectedUser());
  };

  return (
    <div className="dialog-overlay" onClick={handleOverlayClick}>
      <div className="dialog">
        <button
          className="dialog-close"
          onClick={() => dispatch(clearSelectedUser())}
        >
          ✕
        </button>

        <div className="dialog-header">
          <img src={user.avatar} alt={user.username} className="dialog-avatar" />
          <div className="dialog-header-info">
            <h2 className="dialog-name">{user.full_name}</h2>
            <span className="dialog-username">@{user.username}</span>
            <span className={`gender-badge gender-${user.gender}`}>
              {user.gender}
            </span>
          </div>
        </div>

        <div className="dialog-grid">
          <Field label="First Name" value={user.first_name} />
          <Field label="Last Name" value={user.last_name} />
          <Field label="Email" value={user.email} />
          <Field label="Phone" value={user.phone} />
          <Field label="Date of Birth" value={user.dob} />
          <Field label="Age" value={String(user.age)} />
          <Field label="Job" value={user.job} />
          <Field label="Company" value={user.company} />
          <Field label="City" value={user.city} />
          <Field label="State" value={user.state} />
          <Field label="Country" value={user.country} />
          <Field label="Postal Code" value={user.postal_code} />
        </div>

        <div className="dialog-address-section">
          <label className="field-label" htmlFor="address-input">
            Address <span className="editable-tag">editable</span>
          </label>
          <textarea
            id="address-input"
            className="address-textarea"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={2}
          />
        </div>

        <div className="dialog-footer">
          <button
            className="btn-secondary"
            onClick={() => dispatch(clearSelectedUser())}
          >
            Cancel
          </button>
          <button className="btn-primary" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDialog;
