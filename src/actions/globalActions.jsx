import TYPES from './types';
export function setPaths( data ) {
    return {
        type: TYPES.SETPATHS,
        payload: data
    }
}