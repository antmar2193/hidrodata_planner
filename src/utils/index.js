import { List } from 'immutable';
import { v4 as uuidv4 } from 'uuid';
import storage from "../services/storage";

const Util = {
    guid: () => {
        const guid = uuidv4()
        return guid;
    },

    transformSavedState: (st) => {
        console.log('st', st)

        if (!st) {
            return null;
        }
        let routes = st.routes.map((r) => {
            return Object.assign({}, r, {
                wayPoints: List(r.wayPoints)
            });
        });
        let transformed = Object.assign({}, st, {
            routes: List(routes),
            wayPoints: List(st.wayPoints)
        });
        return transformed;
    },

    getMapsApiKey: () => {
        return "AIzaSyCekxG8ld1Y78n6p-dMPGMQaYE-oupeOzk";
    },

    createStore: () => {
        const data = {
            activeRouteID: "f928561c-7501-4291-8fdf-b8565ce4846b",
            routes: [
                {
                    id: "f928561c-7501-4291-8fdf-b8565ce4846b",
                    name: "New Route",
                    wayPoints: ["8cb0ad11-a067-4861-88ed-41cb4a076c3d"]
                }],
            wayPoints: [
                {
                    id: "8cb0ad11-a067-4861-88ed-41cb4a076c3d",
                    name: ""
                }
            ],
            editingWayPoint: "933d6bf3-91e8-4cb6-ae52-3a162e0697ea"
        }
        if(!storage.get('appState')) {
            storage.set('appState', JSON.stringify(data))
        }
    },

    convertDataFromFireware: (data) => {
        let results = data.value;
        let wayPoints = [];
        if(results.home) {
            wayPoints.push(results.home)
        }
        results.waypoints.map((res) => {
            const waypoint = [res[0], res[1]]
            wayPoints.push(waypoint)
        })

        return wayPoints;
    }
};

export default Util;
