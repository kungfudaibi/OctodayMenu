export function getToken() {
	try {
		return uni.getStorageSync('token') || ''
	} catch (e) {
		return ''
	}
}

export function setToken(token) {
	try {
		uni.setStorageSync('token', token || '')
	} catch (e) {}
}

export function clearToken() {
	try {
		uni.removeStorageSync('token')
	} catch (e) {}
}

export function getUser() {
	try {
		return uni.getStorageSync('user') || null
	} catch (e) {
		return null
	}
}

export function setUser(user) {
	try {
		uni.setStorageSync('user', user || null)
	} catch (e) {}
}

export function clearUser() {
	try {
		uni.removeStorageSync('user')
	} catch (e) {}
}