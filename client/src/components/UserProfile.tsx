import { trpc } from '../trpc';
import { useState } from 'react';

export function UserProfile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const utils = trpc.useUtils();
  const { data: users, isLoading } = trpc.getUsers.useQuery();
  const createMutation = trpc.createUser.useMutation({
    onSuccess: () => {
      utils.getUsers.invalidate();
      setName('');
      setEmail('');
    },
  });
  const deleteMutation = trpc.deleteUser.useMutation({
    onSuccess: () => {
      utils.getUsers.invalidate();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({ name, email });
  };

  if (isLoading) return <div className="loading">Loading...</div>;

  return (
    <div className="container">
      <h1>👥 User Management</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={createMutation.isPending}>
          {createMutation.isPending ? 'Creating...' : 'Create User'}
        </button>
      </form>

      <div className="users-list">
        <h2>Users ({users?.length})</h2>
        {users?.map((user) => (
          <div key={user.id} className="user-card">
            <div>
              <strong>{user.name}</strong>
              <p>{user.email}</p>
            </div>
            <button
              onClick={() => deleteMutation.mutate({ id: user.id })}
              className="delete-btn"
              disabled={deleteMutation.isPending}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}