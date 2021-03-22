import React, { Component } from 'react';
import createSagaMiddleware from "redux-saga";
import createStorageMiddleware from "./middlewares/state-storage";
import Actions from "./actions";
import {Provider} from "react-redux"
import {createStore, applyMiddleware, compose} from "redux"
import appReducer from "./reducers/app"
import Routes from "./containers/routes"
import rootSagas from "./sagas";
import APIService from "./services/api"
import Util from "./utils";

const DB_NAME = 'appState';

const sagaMiddleware = createSagaMiddleware();
const storageMiddleware = createStorageMiddleware(DB_NAME);
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
    appReducer,
    composeEnhancers(applyMiddleware(sagaMiddleware, storageMiddleware))
);
sagaMiddleware.run(rootSagas);
Util.createStore();

class App extends Component {
  UNSAFE_componentWillMount() {
    APIService.initMapService(this.props.mapService);
  }

  componentDidMount() {
    store.dispatch(Actions.loadMap());
  }

  render() {
    return (
        <Provider store={store}>
          <div className="route-planner">
            <Routes mapService={this.props.mapService}/>
          </div>
        </Provider>
    )
  }
}

export default App;
