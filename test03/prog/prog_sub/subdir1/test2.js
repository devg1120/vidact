function App() {
    return (
        <div>
            Hello World!
        </div>
    );
}

document.body.innerHTML = "";
document.body.append(App({}).element.element);

