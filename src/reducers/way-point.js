import ActionTypes from "../actions/types";
import Utils from '../utils'
let DEFAULT_NAME = '';

const wayPoint = (state = {}, action) => {
    switch (action.type) {
        case ActionTypes.ADD_WAY_POINT:
            return {
                id: Utils.guid(),
                name: DEFAULT_NAME
            };
        case ActionTypes.CHANGE_WAY_POINT_NAME:
            return Object.assign({}, state, {
                name: (action.newName.trim() || DEFAULT_NAME)
            });
        case ActionTypes.OPEN_WAY_POINT_DETAILS:
            return Object.assign({}, state, {
                detailsOpen: true
            });
        case ActionTypes.CLOSE_WAY_POINT_DETAILS:
            return Object.assign({}, state, {
                detailsOpen: false
            });
        default:
            return state;
    }
};

export default wayPoint;
