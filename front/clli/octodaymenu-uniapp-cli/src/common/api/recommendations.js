import request from '../request';

export const getRecommendations = (params = {}) => {
	return request({
		url: '/api/recommendations/random',
		method: 'GET',
		params
	});
};