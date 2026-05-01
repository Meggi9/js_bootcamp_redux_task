import React from 'react';
import type { User } from '../types/user';
import { useAppDispatch } from '../hooks/redux';
import { deleteUser, selectUser } from '../store/usersSlice';

interface Props {
  users: User[];
}

const genderIcon = (g: string) => {
  if (g === 'male') return '♂';
  if (g === 'female') return '♀';
  return '⚧';
};

const UserTable: React.FC<Props> = ({ users }) => {
  const dispatch = useAppDispatch();

  if (users.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">👤</span>
        <p>No users yet. Add one above.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th></th>
            <th>Username</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Gender</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr
              key={u.id}
              className="user-row"
              onClick={() => dispatch(selectUser(u))}
            >
              <td className="avatar-cell">
                <img src={u.avatar} alt={u.username} className="avatar" />
              </td>
              <td className="username-cell">@{u.username}</td>
              <td>{u.full_name}</td>
              <td className="email-cell">{u.email}</td>
              <td className="address-cell">{u.address}</td>
              <td className="gender-cell">
                <span className={`gender-badge gender-${u.gender}`}>
                  {genderIcon(u.gender)} {u.gender}
                </span>
              </td>
              <td className="action-cell">
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(deleteUser(u.id));
                  }}
                  title="Delete user"
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
