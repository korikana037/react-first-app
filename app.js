import React from 'react';
import ReactDOM from 'react-dom/client';

// const jsxHeading = <h1>Hello World Using Jsx</h1>; 
const HeadingComponent = () => {
    return <h1>React Functional Component</h1>;
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<HeadingComponent />);

