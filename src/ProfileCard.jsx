import React from 'react';

function ProfileCard({ name, role, isActive, skills }) {
  // Styling in JSX using JavaScript objects
  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    width: '200px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    backgroundColor: isActive ? '#f0fff0' : '#fff0f0' // Conditional styling
  };

  const badgeStyle = {
    padding: '4px 8px',
    borderRadius: '12px',
    color: 'white',
    fontSize: '12px',
    backgroundColor: isActive ? 'green' : 'red' // Conditional styling
  };

  return (
    <div style={cardStyle}>
      <h2>{name}</h2>
      <p><strong>Role:</strong> {role}</p>
      
      {/* Conditional Rendering (Ternary Operator) */}
      <p>
        Status: <span style={badgeStyle}>{isActive ? 'Online' : 'Offline'}</span>
      </p>

      {/* Conditional Rendering (Logical &&) */}
      {skills.length > 0 && (
        <div>
          <h4>Skills:</h4>
          <ul>
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ProfileCard;