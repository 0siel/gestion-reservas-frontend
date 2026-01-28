export const localhost: string = 'http://localhost';

export const environment = {
    production: false,
    apiUrl: localhost.concat(':8090/api/'),
    authUrl: localhost.concat(':9000/api/login'),
    apiUsuarios: localhost.concat(':8090/admin/usuarios/'),
};