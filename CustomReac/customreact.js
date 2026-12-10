function customrender(reactElement, contaner){
//     const domelement = document.createElement(reactElement.type)
//     domelement.innerHTML = reactElement.Children
//     domelement.setAttribute('hrf', reactElement.props.href)

//     domelement.setAttribute('target', reactElement.props.target)

//     contaner.appendChild(domelement)
const domElement = document.createElement(reactElemet.type)
domElement.innerHTML = reactElemet.Children
for(const prop in reactElemet.props){
    if(prop === 'children') continue
    domElement.setAttribute(prop, reactElemet.props[prop])
}
contaner.appendChild(domElement)
}

// 2nd approach;

const reactElemet = {
    type : 'a',
    props : {
        href : 'https://google.com',
        target : '_blank'
    },
    Children : 'click the visit google'
}
const mainContainer = document.querySelector('#root')

customrender(reactElemet ,mainContainer)
