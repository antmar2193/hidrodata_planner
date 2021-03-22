import React, { Component } from 'react';
import EditableText from "./core/editable-text"
import RouteInfo from "./route-info"
import WayPoints from "../containers/way-points"
import AppBar from "./app-bar"
import logo from "../hidrodata_logo.png";

class Route extends Component {

    constructor(props) {
        super(props);
    }

    handleRouteNameChange(newName) {
        this.props.onNameChange(this.props.route.id, newName);
    }

    renderRouteName() {
        const route = this.props.route;
        return (
            <div className="route-name">
                <EditableText
                    onSave={this.handleRouteNameChange.bind(this)}
                    value={route.name}/>
            </div>
        )
    }

    render() {
        const route = this.props.route;
        return (
            <div className={'route'}>
                <AppBar/>
                <RouteInfo route={route}/>
                <WayPoints route={route} mapService={this.props.mapService}/>
                <div className={'footer'}>
                    <img src={logo} alt="logo"/>
                </div>
            </div>
        )

    }
}

export default Route;
