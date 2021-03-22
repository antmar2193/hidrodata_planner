import React, {Component} from 'react';

class AppBar extends Component {

    render() {
        return (
            <header className="app-bar">
                <h1>Route Planner</h1>
                <div className="author-details">
                    <p>Built by <a href="https://kreitech.io/" title="Developers">Kreitech</a></p>
                </div>
            </header>
        )
    }
}

export default AppBar;
