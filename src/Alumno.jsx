import React from 'react';

const Alumno = () => {
  const misDatos = {
    matricula: "21298896",
    nombre: "Juan Carlos Hernandez Chavez",
    edad: 21,
    correo: "juancarloshernandezchavez777@gmail.com"
  };

  return (
    <div style={{ 
      padding: '30px', 
      border: '1px solid #ddd', 
      borderRadius: '10px', 
      margin: '40px auto', 
      maxWidth: '500px',
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2 style={{ color: '#0056b3', textAlign: 'center', marginBottom: '20px' }}>
        Datos del Alumno
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <p style={{ margin: 0, fontSize: '16px' }}>
          <strong style={{ color: '#333' }}>Matrícula:</strong> {misDatos.matricula}
        </p>
        <p style={{ margin: 0, fontSize: '16px' }}>
          <strong style={{ color: '#333' }}>Nombre:</strong> {misDatos.nombre}
        </p>
        <p style={{ margin: 0, fontSize: '16px' }}>
          <strong style={{ color: '#333' }}>Edad:</strong> {misDatos.edad} años
        </p>
        <p style={{ margin: 0, fontSize: '16px' }}>
          <strong style={{ color: '#333' }}>Correo:</strong> {misDatos.correo}
        </p>
      </div>
    </div>
  );
};

export default Alumno;