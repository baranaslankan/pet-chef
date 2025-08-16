import React from 'react';

const Recommendation = ({ nutrition }) => {
  if (!nutrition) return null;
  let result = 'OK';
  if (nutrition.fat_total_g > 20) result = 'Not ideal';
  else if (nutrition.protein_g > 20) result = 'Good';
  return (
    <div className="recommendation">
  <b>Recommendation:</b> {result}
    </div>
  );
};

export default Recommendation;
