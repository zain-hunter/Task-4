export default function UserCard({ name, email, phone, onDelete }) {
  return (
    <div className="user-card">
      <p className="user-name">{name}</p>
      <p className="user-detail">{email}</p>
      <p className="user-detail">{phone}</p>
      <button className="remove-btn" onClick={onDelete}>
        [ Remove ]
      </button>
    </div>
  );
}
