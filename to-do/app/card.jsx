export default function Card({ nombre, edad, profesion }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      margin: '10px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>{nombre}</h3>
      <p><strong>Edad:</strong> {edad}</p>
      <p><strong>Profesión:</strong> {profesion}</p>
    </div>
  );
}