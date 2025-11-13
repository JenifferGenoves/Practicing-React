import React from "react";

function NavBar (props) {
    const items = props.items.map((item, index) => (
        <li key={index} className="nav-item mx-2">
            <a className="nav-link" href={item.url}>{item.label}</a>
        </li>
    ));

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light justify-content-start">
            <a className="navbar-brand" href="#">
                <img style={{maxWidth: "110px"}} src={props.logo} />
            </a>
            <ul className="navbar-nav flex-row">{items}</ul>
        </nav>
    );
};


export default NavBar;

