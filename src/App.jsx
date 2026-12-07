import { useState, useEffect } from "react";
import ContactForm from "./ContactForm";

// Each person gets a color based on the first letter of their name
const COLORS = [
  "#6366f1",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#ef4444",
  "#8b5cf6",
];
const getColor = (name) => COLORS[name.charCodeAt(0) % COLORS.length];

function App() {
  // ----- State -----
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState("view"); // "view" or "form"
  const [editId, setEditId] = useState(null); // null = adding, id = editing
  const [search, setSearch] = useState("");

  // Save to the browser whenever contacts change
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  // ----- READ -----
  const filtered = contacts
    .filter((c) =>
      `${c.firstName} ${c.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    )
    .sort((a, b) => a.firstName.localeCompare(b.firstName));

  const selected = contacts.find((c) => c.id === selectedId);

  // ----- Opening things -----
  const handleSelect = (contact) => {
    setSelectedId(contact.id);
    setMode("view");
  };

  const openAddForm = () => {
    setEditId(null);
    setMode("form");
  };

  const openEditForm = () => {
    setEditId(selected.id);
    setMode("form");
  };

  // ----- CREATE and UPDATE -----
  const handleSave = (data) => {
    if (editId) {
      // UPDATE
      setContacts(
        contacts.map((c) => (c.id === editId ? { ...data, id: editId } : c)),
      );
      setSelectedId(editId);
    } else {
      // CREATE
      const newContact = { ...data, id: Date.now() };
      setContacts([...contacts, newContact]);
      setSelectedId(newContact.id);
    }
    setMode("view");
  };

  // ----- DELETE -----
  const handleDelete = () => {
    if (window.confirm(`Delete ${selected.firstName}?`)) {
      setContacts(contacts.filter((c) => c.id !== selected.id));
      setSelectedId(null);
    }
  };

  return (
    <div className="app">
      {/* ===== LEFT PANEL ===== */}
      <div className="left">
        <div className="left-header">
          <h2>📒 Contacts</h2>
          <p>{contacts.length} saved</p>
        </div>

        <div className="left-body">
          <input
            className="search"
            placeholder="🔍  Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="btn primary full" onClick={openAddForm}>
            + Add new contact
          </button>

          <ul className="list">
            {filtered.map((c) => (
              <li
                key={c.id}
                className={c.id === selectedId ? "item active" : "item"}
                onClick={() => handleSelect(c)}
              >
                <div
                  className="avatar"
                  style={{ backgroundColor: getColor(c.firstName) }}
                >
                  {c.firstName[0].toUpperCase()}
                </div>
                <div>
                  <strong>
                    {c.firstName} {c.lastName}
                  </strong>
                  <p>{c.phone}</p>
                </div>
              </li>
            ))}
          </ul>

          {filtered.length === 0 && (
            <p className="empty small">No contacts found.</p>
          )}
        </div>
      </div>

      {/* ===== RIGHT PANEL ===== */}
      <div className="right">
        {mode === "form" ? (
          <div className="form-wrap">
            <ContactForm
              key={editId || "new"}
              contact={editId ? selected : null}
              onSave={handleSave}
              onCancel={() => setMode("view")}
            />
          </div>
        ) : selected ? (
          <div className="details">
            {/* Colored banner at the top */}
            <div className="banner"></div>

            <div className="profile">
              <div
                className="big-avatar"
                style={{ backgroundColor: getColor(selected.firstName) }}
              >
                {selected.firstName[0].toUpperCase()}
              </div>
              <h2>
                {selected.firstName} {selected.lastName}
              </h2>
              <p className="company">{selected.company || "No company"}</p>

              {/* Quick actions */}
              <div className="actions">
                <a className="action" href={`tel:${selected.phone}`}>
                  📞 Call
                </a>
                {selected.email && (
                  <a className="action" href={`mailto:${selected.email}`}>
                    ✉️ Email
                  </a>
                )}
              </div>

              {/* Info rows */}
              <div className="info">
                <div className="info-row">
                  <span>📱</span>
                  <div>
                    <small>Phone</small>
                    <p>{selected.phone}</p>
                  </div>
                </div>
                <div className="info-row">
                  <span>✉️</span>
                  <div>
                    <small>Email</small>
                    <p>{selected.email || "-"}</p>
                  </div>
                </div>
                <div className="info-row">
                  <span>🎂</span>
                  <div>
                    <small>Birthday</small>
                    <p>{selected.birthday || "-"}</p>
                  </div>
                </div>
                <div className="info-row">
                  <span>📍</span>
                  <div>
                    <small>Address</small>
                    <p>{selected.address || "-"}</p>
                  </div>
                </div>
                <div className="info-row">
                  <span>📝</span>
                  <div>
                    <small>Notes</small>
                    <p>{selected.notes || "-"}</p>
                  </div>
                </div>
              </div>

              <div className="buttons">
                <button className="btn primary" onClick={openEditForm}>
                  ✏️ Edit
                </button>
                <button className="btn danger" onClick={handleDelete}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="placeholder">
            <div className="placeholder-icon">👥</div>
            <h2>No contact selected</h2>
            <p>Pick a contact from the list or add a new one.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
