function App() {
    return (
        <div>
            Hello World2!
        </div>
    );
}

document.body.innerHTML = "";
document.body.append(App({}).element.element);

