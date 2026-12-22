const LOCAL_API_URL = 'http://localhost:5000';
const DEPLOYED_API_URL = 'https://nephroscan-0tko.onrender.com';

const configuredUrl = process.env.REACT_APP_API_URL;
const defaultUrl = process.env.NODE_ENV === 'production' ? DEPLOYED_API_URL : LOCAL_API_URL;
const API_URL = (configuredUrl || defaultUrl).replace(/\/+$/, '');

export default API_URL;
