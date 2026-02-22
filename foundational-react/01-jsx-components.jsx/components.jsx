import React from "react";

// functional component
const FuncGreeting = ({name}) => {
    return (
        <div>
            <h1>Hello, {name}</h1>
            <h2>Good to see you</h2>
        </div>
    )
}

// class component
class ClassGreeting extends React.Component {
    render() {
        return (
            <div>
                <h1>Hello, {this.props.name}</h1>
                <h2>Good to see you</h2>
            </div>
        )
    }
}