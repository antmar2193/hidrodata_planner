let mapService;
let directionsService;

let API = {

    initMapService: (google) => {
        mapService = google;
        directionsService = new mapService.maps.DirectionsService();
    },

    fetchRoutes: (wayPoints) => {
        return new Promise((resolve, reject) => {
            if (wayPoints.length < 2) {
                resolve();
            } else {
                let request = {
                    origin: wayPoints[0].name,
                    destination: wayPoints[wayPoints.length - 1].name,
                    travelMode: mapService.maps.TravelMode.DRIVING
                };
                let wayPointsInBetween = [];
                let noOfWayPointsInBetween = wayPoints.length - 2;

                if (noOfWayPointsInBetween > 0) {
                    for (let i = 1; i <= noOfWayPointsInBetween; i++) {
                        wayPointsInBetween.push({location: wayPoints[i].name});
                    }
                    request.waypoints = wayPointsInBetween;
                }

                directionsService.route(request, (response, status) => {
                    if (status === 'OK') {
                        resolve({
                            response,
                            status
                        });
                    } else {
                        reject(status);
                    }
                });
            }
        });
    },

    fetchFromFiware: () => {
        const url = "http://hidrodata.kreitech.io:1026/v2/entities/urn:ngsi-ld:Boat:001/attrs/plan?metadata=dateModified,dateCreated"
        let myHeaders = new Headers();
        let options = {
            method: 'GET',
            headers: myHeaders,
            mode: 'cors'
        };

        return fetch(url, options)
            .then((resp) => resp.json())
            .then(function(data) {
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
            })
            .catch(function(error) {
                console.log("Error fetching data from firware", error);
            });
    }
};

export default API;
