const reactElement = {
    type: 'a',
    props: {
        href: 'https://www.google.com',
        target: '_blank',
    },
    children: 'Click me to visit Google'
}
const mainContainer = document.getElementById('root');
customRender(reactElement, mainContainer);

function customRender(reactElement, container) {
    const domElement = document.createElement(reactElement.type);
    for (const prop in reactElement.props) {
        // domElement[prop] = reactElement.props[prop];
        domElement.setAttribute(prop, reactElement.props[prop]);
    }
    domElement.textContent = reactElement.children;
    container.appendChild(domElement);
}