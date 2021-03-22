import React from 'react';
import reportWebVitals from './reportWebVitals';
import {Loader, LoaderOptions} from "google-maps";
import ReactDOM from 'react-dom';
import domReady from "domready";
import App from "./App";
import './index.css';
import './scss/base.scss';
import Util from './utils';

let options: LoaderOptions = {
    libraries: ['places'],
};
const loader = new Loader(Util.getMapsApiKey(), options);

domReady(async () => {
    const google = await loader.load();
    ReactDOM.render(
        <React.StrictMode>
            <App mapService={google}/>
        </React.StrictMode>,
        document.getElementById('root')
    );
});

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals(console.log);
