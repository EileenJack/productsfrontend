import axios from './axiosInstance';

// Llamada a la API para el registro de usuarios
export const registerRequest = (user) => axios.post('/register', user);

// Llamar el api de inisio de sesión
export const loginRequest = (user) => axios.post('/login', user);

// Llamada al api para validar el token de inicio de sesion
export const verifyTokenRequest = () => axios.get('/verify');

// Request para cerrar la sesión del usuario
export const logoutRequest = () => axios.post('/logout');
