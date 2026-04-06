import request from '../request';

export const registerByEmail = ({ email, password, nickname }) => {
	return request({
		url: '/api/auth/register/email',
		method: 'POST',
		data: { email, password, nickname },
	});
};

export const loginByEmail = ({ email, password }) => {
	return request({
		url: '/api/auth/login/email',
		method: 'POST',
		data: { email, password },
	});
};

// Back-compat aliases
export const login = loginByEmail;