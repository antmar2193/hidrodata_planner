const ActionTypes = require('../actions/types');
const wayPoint = require('./way-point');

const DEFAULTS = [];

const wayPoints = (state = DEFAULTS, action) => {

    switch (action.type) {
        case ActionTypes.ADD_WAY_POINT:
            return [
                ...state,
                wayPoint(undefined, action)
            ];
        case ActionTypes.REMOVE_WAY_POINT:
            return state.filter((wp)=> {
                return wp.id !== action.id
            });
        default:
            return state;
    }

};

export default wayPoints;
