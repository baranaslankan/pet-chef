import React, { useState } from 'react';
import PetProfileForm from '../components/PetProfileForm';

const PetProfilePage = () => {
  const [profile, setProfile] = useState(null);
  return (
    <div className="container">
      <PetProfileForm onSave={setProfile} />
      {profile && (
        <div className="pet-profile-summary">
          <h3>Profile Saved</h3>
          <p><b>Name:</b> {profile.name}</p>
          <p><b>Type:</b> {profile.type}</p>
          <p><b>Age:</b> {profile.age}</p>
          <p><b>Weight:</b> {profile.weight}</p>
          <p><b>Allergy:</b> {profile.allergy}</p>
        </div>
      )}
    </div>
  );
};

export default PetProfilePage;
