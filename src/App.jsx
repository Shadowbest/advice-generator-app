import AdviceGenerator from "./components/AdviceGenerator.jsx";

export default function App() {
    return (
        <>
            <header>
                <h1 className="sr-only">Advice Generator</h1>
            </header> 

            <main>
                <AdviceGenerator />
            </main>
        </>
    );
}