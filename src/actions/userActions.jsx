import TYPES from "./types"

export function createUser(data) {
    return {
        type: TYPES.CREATEUSER,
        payload: data
    }
}

export function setAuth(data) {
    return {
        type: TYPES.SETAUTH,
        payload: data
    }
}
