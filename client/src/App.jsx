import { useEffect, useRef, useState } from 'react';

const STATUS_LABELS = {
  pending: 'Chờ duyệt',
  approved: 'Đã duyệt',
  rejected: 'Từ chối',
};

const NOT_DECIDED_TEXT = 'Chưa có';

async function callApi(path, userId, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(userId ? { 'X-User-Id': String(userId) } : {}),
    },
  });
  const body = await response.json();
  if (!response.ok) {
    throw new Error(body.error || 'Có lỗi xảy ra.');
  }
  return body;
}

function LoginForm({ onLogin }) {
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    callApi('/api/users')
      .then((list) => {
        setUsers(list);
        setUserId(String(list[0]?.id ?? ''));
      })
      .catch((e) => setError(e.message));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      onLogin(await callApi('/api/login', null, { method: 'POST', body: JSON.stringify({ userId: Number(userId) }) }));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Người dùng
        <select value={userId} onChange={(e) => setUserId(e.target.value)}>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name} ({user.role === 'manager' ? 'quản lý' : 'nhân viên'})
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Đăng nhập</button>
      {error && <span className="error">{error}</span>}
    </form>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({ startDate: '', endDate: '', reason: '' });
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const latestReload = useRef(0);

  async function reload(currentUser, status = statusFilter) {
    const reloadId = ++latestReload.current;
    const query = status ? `?${new URLSearchParams({ status })}` : '';
    const [me, list] = await Promise.all([
      callApi('/api/me', currentUser.id),
      callApi(`/api/leave-requests${query}`, currentUser.id),
    ]);
    // Bỏ qua phản hồi cũ khi đã có lần tải mới hơn.
    if (reloadId !== latestReload.current) {
      return;
    }
    setUser({ ...currentUser, leaveBalance: me.leaveBalance });
    setRequests(list);
  }

  function handleLogin(loggedInUser) {
    setError('');
    setStatusFilter('');
    reload(loggedInUser, '').catch((e) => setError(e.message));
  }

  function handleStatusChange(event) {
    const status = event.target.value;
    setStatusFilter(status);
    setError('');
    reload(user, status).catch((e) => setError(e.message));
  }

  async function handleCreate(event) {
    event.preventDefault();
    setError('');
    try {
      await callApi('/api/leave-requests', user.id, { method: 'POST', body: JSON.stringify(form) });
      setForm({ startDate: '', endDate: '', reason: '' });
      await reload(user);
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleDecision(id, action) {
    setError('');
    try {
      await callApi(`/api/leave-requests/${id}/${action}`, user.id, { method: 'POST' });
      await reload(user, '');
    } catch (e) {
      setError(e.message);
    }
  }

  if (!user) {
    return (
      <main>
        <h1>Nghỉ phép</h1>
        <LoginForm onLogin={handleLogin} />
        {error && <p className="error">{error}</p>}
      </main>
    );
  }

  return (
    <main>
      <header>
        <h1>Nghỉ phép</h1>
        <div>
          <span data-testid="current-user">
            {user.name} ({user.role === 'manager' ? 'quản lý' : 'nhân viên'})
          </span>{' '}
          | Số ngày phép còn lại: <strong data-testid="leave-balance">{user.leaveBalance}</strong>{' '}
          <button onClick={() => setUser(null)}>Đăng xuất</button>
        </div>
      </header>

      <form onSubmit={handleCreate}>
        <label>
          Từ ngày
          <input
            type="date"
            required
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
          />
        </label>
        <label>
          Đến ngày
          <input
            type="date"
            required
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
          />
        </label>
        <label>
          Lý do
          <input value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
        </label>
        <button type="submit">Gửi đơn</button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      <label>
        Trạng thái
        <select value={statusFilter} onChange={handleStatusChange}>
          <option value="">Tất cả</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <table>
        <thead>
          <tr>
            <th>Mã đơn</th>
            <th>Nhân viên</th>
            <th>Từ ngày</th>
            <th>Đến ngày</th>
            <th>Số ngày</th>
            <th>Lý do</th>
            <th>Trạng thái</th>
            <th>Người duyệt</th>
            <th>Ngày duyệt</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((item) => (
            <tr key={item.id} data-testid={`request-${item.id}`}>
              <td>{item.id}</td>
              <td>{item.userName}</td>
              <td>{item.startDate}</td>
              <td>{item.endDate}</td>
              <td>{item.days}</td>
              <td>{item.reason}</td>
              <td>{STATUS_LABELS[item.status]}</td>
              <td>{item.decidedByName ?? NOT_DECIDED_TEXT}</td>
              <td>{item.decidedAt ? item.decidedAt.slice(0, 10) : NOT_DECIDED_TEXT}</td>
              <td>
                {user.role === 'manager' && item.status === 'pending' && (
                  <>
                    <button onClick={() => handleDecision(item.id, 'approve')}>Duyệt</button>{' '}
                    <button onClick={() => handleDecision(item.id, 'reject')}>Từ chối</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
