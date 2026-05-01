import React from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { addRandomUser } from '../store/usersSlice';

const AddUserButton: React.FC = () => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector((s) => s.users.loading);
  const error = useAppSelector((s) => s.users.error);

  return (
    <div className="toolbar">
      <button
        className="btn-primary add-btn"
        onClick={() => dispatch(addRandomUser())}
        disabled={loading}
      >
        {loading ? (
          <span className="spinner">⟳</span>
        ) : (
          '+ Add Random User'
        )}
      </button>
      {error && <span className="error-msg">⚠ {error}</span>}
    </div>
  );
};

export default AddUserButton;
