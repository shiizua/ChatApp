import React from 'react';
import { Users } from 'lucide-react';
import UserItem from './UserItem';

const UsersSidebar = ({ connectedUsers }) => {
  return (
    <aside style={{
      background: 'white',
      borderLeft: '1px solid #e2e8f0',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        padding: '20px',
        borderBottom: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <Users size={20} style={{ color: '#667eea' }} />
        <h2 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#2d3748',
          margin: 0
        }}>
          Online ({connectedUsers.length})
        </h2>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
        {connectedUsers.map((user) => (
          <UserItem key={user.id} user={user} />
        ))}
      </div>
    </aside>
  );
};

export default UsersSidebar;