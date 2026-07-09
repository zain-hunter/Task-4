import { useState } from "react";

export default function UserForm({ onAddUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setFormError("Name is required.");
      return;
    }
    if (!email.trim()) {
      setFormError("Email is required.");
      return;
    }
    if (!phone.trim()) {
      setFormError("Phone is required.");
      return;
    }


    setFormError("");
    onAddUser({ name, email, phone });



    setName("");
    setEmail("");
    setPhone("");
  };

  return (
    <div className="user-form">
      <p className="section-label">Add New User</p>
      <form onSubmit={handleSubmit}>
        <input
          className="form-input"
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="form-input"
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="form-input"
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button className="add-btn" type="submit">
          [ Add User ]
        </button>
      </form>
      {formError && <p className="form-error">{formError}</p>}
    </div>
  );
}
