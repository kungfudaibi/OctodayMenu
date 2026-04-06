import request from '../request';

export const getRestaurants = (params = {}) => {
	return request({
		url: '/api/restaurants',
		method: 'GET',
		params,
	});
};

export const getRestaurantById = (id) => {
	return request({
		url: `/api/restaurants/${id}`,
		method: 'GET',
	});
};

// Back-compat aliases
export const fetchRestaurants = getRestaurants;
export const fetchRestaurantById = getRestaurantById;