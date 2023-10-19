import TYPES from "./types";

export function setIsCreateDocument(data) {
    return {
        type: TYPES.SETISCREATEDOCUMENT,
        payload: data
    }
}

export function addDocument(data) {
    return {
        type: TYPES.ADDDOCUMENT,
        payload: data
    }
}

export function addFile(data) {
    return {
        type: TYPES.ADDFILE,
        payload: data
    }
}


export function addVersion(data) {
    return {
        type: TYPES.ADDVERSION,
        payload: data
    }
}