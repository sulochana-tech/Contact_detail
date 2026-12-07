import { useState } from "react";

const EMPTY = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  company: "",
  birthday: "",
  address: "",
  notes: "",
};

function ContactForm({ contact, onSave, onCancel }) {
  // If a contact is passed in we are editing, otherwise we are adding
  const [form, setForm] = useState(contact || EMPTY);
  const [errors, setErrors] = useState({});

  // Update one field while typing
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Check the fields and return a list of errors
  const validate = () => {
    const newErrors = {};

    if (form.firstName.trim() === "") {
      newErrors.firstName = "First name is required.";
    }

    if (form.phone.trim() === "") {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid phone number.";
    }

    if (form.email.trim() !== "" && !/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    // Save only if there are no errors
    if (Object.keys(newErrors).length === 0) {
      onSave(form);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{contact ? "Edit contact" : "New contact"}</h2>

      <div className="row">
        <div>
          <label>First name *</label>
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <p className="error">{errors.firstName}</p>}
        </div>
        <div>
          <label>Last name</label>
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="row">
        <div>
          <label>Phone *</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+977 9800000000"
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>
        <div>
          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@example.com"
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
      </div>

      <div className="row">
        <div>
          <label>Company</label>
          <input name="company" value={form.company} onChange={handleChange} />
        </div>
        <div>
          <label>Birthday</label>
          <input
            type="date"
            name="birthday"
            value={form.birthday}
            onChange={handleChange}
          />
        </div>
      </div>

      <label>Address</label>
      <input name="address" value={form.address} onChange={handleChange} />

      <label>Notes</label>
      <textarea
        name="notes"
        rows="3"
        value={form.notes}
        onChange={handleChange}
      />

      <div className="buttons">
        <button type="submit" className="btn primary">
          {contact ? "Update" : "Save"}
        </button>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ContactForm;
