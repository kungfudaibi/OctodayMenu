import request from '../request';

export const getFavorites = (params = {}) => {
	return request({
		url: '/api/user/favorites',
		method: 'GET',
		params,
	});
};

export const getHistory = (params = {}) => {
	return request({
		url: '/api/user/history',
		method: 'GET',
		params,
	});
};