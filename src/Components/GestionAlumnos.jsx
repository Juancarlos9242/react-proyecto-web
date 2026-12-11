import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Para cerrar sesión
import { signOut } from 'firebase/auth'; // Para cerrar sesión en Firebase
import { auth } from '../credenciales'; // Para cerrar sesión
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';
import { db } from '../credenciales';

const GestionAlumnos = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [alumnoEditando, setAlumnoEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const navigate = useNavigate(); // Hook para navegar

  const formularioInicial = { nombre: '', matricula: '', edad: '', correo: '' };
  const [formulario, setFormulario] = useState(formularioInicial);

  // CONSULTAR ALUMNOS
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "alumnos"),
      (snapshot) => {
        const lista = snapshot.docs.map(documento => ({ id: documento.id, ...documento.data() }));
        setAlumnos(lista);
        setCargando(false);
      },
      (error) => {
        console.error("Error al consultar alumnos:", error);
        setMensaje("No se pudieron cargar los alumnos.");
        setCargando(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // CERRAR SESIÓN
  const handleCerrarSesion = async () => {
    try {
      await signOut(auth); // Cierra sesión en Firebase
      navigate('/'); // Redirige al Login
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  const handleNuevo = () => {
    setFormulario(formularioInicial);
    setAlumnoEditando(null);
    setMostrarFormulario(true);
    setMensaje('');
  };

  const handleEditar = (alumno) => {
    setFormulario({
      nombre: alumno.nombre || '',
      matricula: alumno.matricula || '',
      edad: alumno.edad ?? '',
      correo: alumno.correo || ''
    });
    setAlumnoEditando(alumno.id);
    setMostrarFormulario(true);
    setMensaje('');
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setMensaje('');

    try {
      const datosAlumno = {
        nombre: formulario.nombre.trim(),
        matricula: formulario.matricula.trim(),
        edad: Number(formulario.edad),
        correo: formulario.correo.trim()
      };

      if (alumnoEditando) {
        await updateDoc(doc(db, "alumnos", alumnoEditando), datosAlumno);
        setMensaje("Alumno actualizado correctamente.");
      } else {
        await addDoc(collection(db, "alumnos"), datosAlumno);
        setMensaje("Alumno registrado correctamente.");
      }

      setFormulario(formularioInicial);
      setAlumnoEditando(null);
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Error al guardar:", error);
      setMensaje("Ocurrió un error al guardar los datos.");
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (id, nombre) => {
    const confirmar = window.confirm(`¿Está seguro de eliminar el registro de ${nombre}?`);
    if (!confirmar) return;

    try {
      await deleteDoc(doc(db, "alumnos", id));
      setMensaje("Alumno eliminado correctamente.");
    } catch (error) {
      console.error("Error al eliminar:", error);
      setMensaje("No se pudo eliminar el alumno.");
    }
  };

  const alumnosFiltrados = alumnos.filter((alumno) => {
    const termino = busqueda.toLowerCase();
    return (
      (alumno.nombre || '').toLowerCase().includes(termino) ||
      (alumno.matricula || '').toLowerCase().includes(termino) ||
      (alumno.correo || '').toLowerCase().includes(termino)
    );
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f6f9', padding: '35px 20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
        
        {/* ENCABEZADO CON BOTÓN DE SALIR */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px' }}>
          <div>
            <h1 style={{ color: '#263445', fontSize: '26px', marginBottom: '8px', marginTop: 0 }}>Administración de Alumnos</h1>
            <p style={{ color: '#777', margin: 0 }}>Consulta, registra, modifica y elimina alumnos del sistema.</p>
          </div>
          <button 
            onClick={handleCerrarSesion}
            style={{ padding: '10px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}
          >
            Cerrar Sesión
          </button>
        </div>

        <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 3px 12px rgba(0,0,0,0.08)' }}>
          {/* BARRA DE HERRAMIENTAS */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px', flexWrap: 'wrap', marginBottom: '25px' }}>
            <button onClick={handleNuevo} style={{ backgroundColor: '#198754', color: 'white', border: 'none', padding: '11px 18px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>
              + Nuevo Alumno
            </button>
            <input type="text" placeholder="Buscar por nombre o matrícula..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} style={{ padding: '11px 14px', width: '300px', maxWidth: '100%', border: '1px solid #ccc', borderRadius: '5px', fontSize: '14px', outline: 'none' }} />
          </div>

          {/* MENSAJES */}
          {mensaje && <div style={{ padding: '12px', marginBottom: '20px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '5px', fontSize: '14px' }}>{mensaje}</div>}

          {/* TABLA DE ALUMNOS */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '750px', fontSize: '14px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f0f2f5', color: '#333' }}>
                  <th style={estiloTh}>Nombre completo</th>
                  <th style={estiloTh}>Matrícula</th>
                  <th style={estiloTh}>Edad</th>
                  <th style={estiloTh}>Correo institucional</th>
                  <th style={{ ...estiloTh, textAlign: 'center' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {alumnosFiltrados.map((alumno, index) => (
                  <tr key={alumno.id} style={{ backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb' }}>
                    <td style={estiloTd}>{alumno.nombre}</td>
                    <td style={estiloTd}>{alumno.matricula}</td>
                    <td style={estiloTd}>{alumno.edad}</td>
                    <td style={estiloTd}>{alumno.correo}</td>
                    <td style={{ ...estiloTd, textAlign: 'center', whiteSpace: 'nowrap' }}>
                      <button onClick={() => handleEditar(alumno)} style={botonEditar}>✎ Editar</button>
                      <button onClick={() => handleEliminar(alumno.id, alumno.nombre)} style={botonEliminar}>✕ Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {cargando && <p style={estiloVacio}>Cargando alumnos...</p>}
          {!cargando && alumnosFiltrados.length === 0 && (
            <p style={estiloVacio}>{busqueda ? 'No se encontraron alumnos.' : 'Todavía no hay alumnos registrados.'}</p>
          )}

          <p style={{ marginTop: '20px', color: '#666', fontSize: '13px' }}>Total de alumnos: <strong>{alumnos.length}</strong></p>
        </div>

        {/* FORMULARIO EMERGENTE */}
        {mostrarFormulario && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '15px', zIndex: 1000 }}>
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', width: '100%', maxWidth: '450px', boxShadow: '0 5px 20px rgba(0,0,0,0.2)' }}>
              <h2 style={{ color: '#263445', marginTop: 0, marginBottom: '25px', fontSize: '21px' }}>
                {alumnoEditando ? 'Editar Alumno' : 'Registrar Nuevo Alumno'}
              </h2>

              <form onSubmit={handleGuardar}>
                <div style={estiloCampo}>
                  <label style={estiloLabel}>Nombre completo:</label>
                  <input type="text" name="nombre" value={formulario.nombre} onChange={handleChange} required style={estiloInput} />
                </div>
                <div style={estiloCampo}>
                  <label style={estiloLabel}>Matrícula:</label>
                  <input type="text" name="matricula" value={formulario.matricula} onChange={handleChange} required style={estiloInput} />
                </div>
                <div style={estiloCampo}>
                  <label style={estiloLabel}>Edad:</label>
                  <input type="number" name="edad" value={formulario.edad} onChange={handleChange} min="1" required style={estiloInput} />
                </div>
                <div style={estiloCampo}>
                  <label style={estiloLabel}>Correo institucional:</label>
                  <input type="email" name="correo" value={formulario.correo} onChange={handleChange} required style={estiloInput} />
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '25px' }}>
                  <button type="submit" disabled={guardando} style={{ ...botonGuardar, opacity: guardando ? 0.7 : 1 }}>
                    {guardando ? 'Guardando...' : alumnoEditando ? 'Guardar cambios' : 'Registrar alumno'}
                  </button>
                  <button type="button" onClick={() => setMostrarFormulario(false)} style={botonCancelar}>Cancelar</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ESTILOS
const estiloTh = { padding: '14px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' };
const estiloTd = { padding: '14px 12px', borderBottom: '1px solid #e5e5e5', color: '#444' };
const botonEditar = { backgroundColor: '#0d6efd', color: 'white', border: 'none', padding: '8px 11px', borderRadius: '4px', cursor: 'pointer', marginRight: '7px', fontSize: '12px', fontWeight: 'bold' };
const botonEliminar = { backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px 11px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' };
const estiloVacio = { textAlign: 'center', padding: '25px', color: '#777', fontSize: '14px' };
const estiloCampo = { display: 'flex', flexDirection: 'column', marginBottom: '16px' };
const estiloLabel = { marginBottom: '7px', color: '#444', fontWeight: 'bold', fontSize: '14px' };
const estiloInput = { padding: '11px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', width: '100%' };
const botonGuardar = { flex: 1, backgroundColor: '#0d6efd', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
const botonCancelar = { backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };

export default GestionAlumnos;