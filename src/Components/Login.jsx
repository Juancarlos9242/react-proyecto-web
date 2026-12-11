import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importante para redirigir
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { auth } from '../credenciales';
import imagenLogin from '../assets/Login.png';

const Login = () => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [modo, setModo] = useState('login');
  const [error, setError] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate(); // Hook para navegar

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMensajeExito('');
    setCargando(true);

    try {
      if (modo === 'login') {
        await signInWithEmailAndPassword(auth, correo, password);
        setMensajeExito('Autenticación exitosa. Acceso concedido al sistema.');
        
        // Redirigir a la ruta /panel después de 1.5 segundos (para que lean el mensaje)
        setTimeout(() => navigate('/panel'), 1500); 

      } else {
        await createUserWithEmailAndPassword(auth, correo, password);
        setMensajeExito(`Registro completado. La cuenta para ${nombre} ha sido creada correctamente.`);
        setModo('login');
        setNombre('');
      }

    } catch (err) {
      console.error(err);
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Credenciales incorrectas. Verifique su correo y contraseña.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('El correo electrónico proporcionado ya se encuentra registrado en el sistema.');
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña no cumple con los requisitos mínimos de seguridad (6 caracteres).');
      } else if (err.code === 'auth/invalid-email') {
        setError('El formato del correo electrónico no es válido.');
      } else {
        setError('Se ha producido un error en el servidor. Por favor, intente más tarde.');
      }
    } finally {
      setCargando(false);
    }
  };

  const cambiarModo = (nuevoModo) => {
    setModo(nuevoModo);
    setError('');
    setMensajeExito('');
  };

  return (
    <div className="login-container">
      <style>{`
        /* ... AQUÍ VA TODO TU CSS ... */
        * { box-sizing: border-box; }
        .login-container { min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 30px 20px; background: linear-gradient(135deg, #eef3fa, #f8faff); font-family: 'Segoe UI', Arial, sans-serif; position: relative; overflow: hidden; }
        .login-card { position: relative; z-index: 1; width: 100%; max-width: 450px; background: white; padding: 42px; border-radius: 18px; box-shadow: 0 12px 45px rgba(25, 55, 95, 0.10); border: 1px solid #edf1f7; }
        .login-header { text-align: center; margin-bottom: 30px; }
        .login-icon { width: 100px; height: 100px; margin: 0 auto 20px; display: flex; justify-content: center; align-items: center; }
        .login-icon img { width: 100%; height: 100%; object-fit: contain; }
        .login-header h2 { color: #173554; font-size: 26px; font-weight: 700; margin: 0 0 10px; }
        .login-subtitle { color: #8793a3; font-size: 14px; line-height: 1.6; margin: 0; }
        .login-tabs { display: flex; background: #f0f4f9; padding: 5px; border-radius: 9px; margin-bottom: 28px; }
        .login-tabs button { flex: 1; padding: 12px; border: none; border-radius: 7px; background: transparent; color: #748297; font-size: 13px; font-weight: 600; cursor: pointer; transition: 0.2s; }
        .login-tabs button.active { background: white; color: #075ba8; box-shadow: 0 2px 8px rgba(0,0,0,0.07); }
        .login-input-group { margin-bottom: 20px; }
        .login-input-group label { display: block; color: #34445a; font-size: 13px; font-weight: 600; margin-bottom: 9px; }
        .login-input-group input { width: 100%; padding: 14px 15px; border: 1px solid #dce3ed; border-radius: 9px; outline: none; font-size: 14px; color: #26384d; background: #fbfcfe; transition: 0.2s; }
        .login-submit { width: 100%; padding: 14px; margin-top: 10px; border: none; border-radius: 9px; background: linear-gradient(135deg, #075ba8, #0875c9); color: white; font-size: 14px; font-weight: 700; cursor: pointer; transition: 0.25s; box-shadow: 0 5px 14px rgba(7,91,168,0.18); }
        .login-message { padding: 12px; border-radius: 8px; font-size: 13px; text-align: center; margin-bottom: 20px; }
        .login-error { color: #842029; background: #f8d7da; border: 1px solid #f5c2c7; }
        .login-success { color: #0f5132; background: #d1e7dd; border: 1px solid #badbcc; }
        .login-footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #edf0f5; color: #9aa5b3; font-size: 12px; }
      `}</style>

      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">
            <img src={imagenLogin} alt="Logo" />
          </div>
          <h2>{modo === 'login' ? '¡Bienvenido!' : 'Crear una cuenta'}</h2>
          <p className="login-subtitle">
            {modo === 'login' ? 'Ingresa tus credenciales para acceder al sistema.' : 'Completa los datos para registrarte.'}
          </p>
        </div>

        <div className="login-tabs">
          <button type="button" className={modo === 'login' ? 'active' : ''} onClick={() => cambiarModo('login')}>Iniciar sesión</button>
          <button type="button" className={modo === 'registro' ? 'active' : ''} onClick={() => cambiarModo('registro')}>Registrarse</button>
        </div>

        {error && <div className="login-message login-error">{error}</div>}
        {mensajeExito && <div className="login-message login-success">{mensajeExito}</div>}

        <form onSubmit={handleSubmit}>
          {modo === 'registro' && (
            <div className="login-input-group">
              <label>Nombre completo</label>
              <input type="text" placeholder="Ingresa tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            </div>
          )}
          <div className="login-input-group">
            <label>Correo electrónico</label>
            <input type="email" placeholder="ejemplo@correo.com" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
          </div>
          <div className="login-input-group">
            <label>Contraseña</label>
            <input type="password" placeholder="Ingresa tu contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="login-submit" disabled={cargando}>
            {cargando ? 'Procesando...' : modo === 'login' ? 'Iniciar sesión →' : 'Crear cuenta →'}
          </button>
        </form>

        <div className="login-footer">
          <strong>Sistema de Gestión de Alumnos</strong><br />
          Plataforma de administración académica
        </div>
      </div>
    </div>
  );
};

export default Login;