import React from 'react';
import ProfileCard from './ProfileCard';

const teamMembers = [
  { id: 1, name: "Aashir", role: "Frontend", isActive: true, skills: ["React", "CSS"] },

  
  { id: 2, name: "Babar", role: "Backend", isActive: false, skills: ["Node", "SQL"] },
  
  { id: 3, name: "Salman", role: "Designer", isActive: true, skills: ["Figma"] }
];

function App() {
  return (
    <>
      <header style={{ textAlign: 'center', padding: '10px', backgroundColor: '#333', color: 'white' }}>
        <h1>Teammates
        
        </h1>


      </header>

      <main style={{ display: 'flex', gap: '20px', padding: '20px', justifyContent: 'center' }}>



        {teamMembers.map((member) => (

          <ProfileCard 
            key={member.id} 
            name={member.name} 
            role={member.role} 
            isActive={member.isActive} 
            skills={member.skills} 

          />
        ))}
      </main>
    </>
  );
}

export default App;