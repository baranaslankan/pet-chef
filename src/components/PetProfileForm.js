import React, { useState } from 'react';

const PetProfileForm = ({ onSave }) => {
  const [form, setForm] = useState({
    name: '',
    type: '',
    age: '',
    weight: '',
    allergy: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form className="pet-profile-form" onSubmit={handleSubmit}>
      <h2>Pet Profile Information (Optional)</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="type" placeholder="Type (Cat/Dog)" value={form.type} onChange={handleChange} />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
      <input name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} />
      <input name="allergy" placeholder="Allergy (if any)" value={form.allergy} onChange={handleChange} />
      <button type="submit">Save</button>
    </form>
  );
};

export default PetProfileForm;
