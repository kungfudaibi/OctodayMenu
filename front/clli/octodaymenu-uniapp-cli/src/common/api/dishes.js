// This file contains API functions related to dishes, including fetching, adding, updating, and deleting dishes.

import request from '../request';

// Fetch all dishes
export const fetchDishes = () => {
    return request({
        url: '/api/dishes',
        method: 'GET'
    });
};

// Back-compat alias used by pages
export const getDishes = fetchDishes;

// Fetch a single dish by ID
export const fetchDishById = (id) => {
    return request({
        url: `/api/dishes/${id}`,
        method: 'GET'
    });
};

// Back-compat alias used by older pages
export const getDishDetails = fetchDishById;

// Add a new dish
export const addDish = (dishData) => {
    return request({
        url: '/api/dishes',
        method: 'POST',
        data: dishData
    });
};

// Update an existing dish
export const updateDish = (id, dishData) => {
    return request({
        url: `/api/dishes/${id}`,
        method: 'PUT',
        data: dishData
    });
};

// Delete a dish
export const deleteDish = (id) => {
    return request({
        url: `/api/dishes/${id}`,
        method: 'DELETE'
    });
};