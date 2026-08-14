import Disclosure from "./components/Disclosure";
import Tabs from "./components/Tabs";
import Modal from "./components/Modal";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>React Assignment</h1>

      <section className="component-section">
        <h2>Disclosure</h2>

        <Disclosure
          title="What is React?"
          content="React is a JavaScript library for building user interfaces."
        />
      </section>

      <section className="component-section">
        <h2>Tabs</h2>

        <Tabs
          tabs={[
            {
              id: "react",
              label: "React",
              content:
                "React is a JavaScript library for building user interfaces.",
            },
            {
              id: "typescript",
              label: "TypeScript",
              content: "TypeScript adds static types to JavaScript.",
            },
            {
              id: "html",
              label: "HTML",
              content: "HTML provides the structure of a web page.",
            },
          ]}
        />
      </section>

      <section className="component-section">
        <h2>Modal</h2>

        <Modal title="My Modal">
          This is the content inside my modal.
        </Modal>
      </section>
    </div>
  );
}

export default App;