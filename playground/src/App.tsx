import { playgroundDemos } from "./demos"

export default function App() {
  return (
    <div className="playground">
      <header className="playground-hero">
        <h1>ApnaTable Playground</h1>
        <p>
          {playgroundDemos.length} isolated demos for every @alsocoder/apna-table feature.
          Use the nav to jump to a section.
        </p>
      </header>

      <nav className="playground-nav" aria-label="Demo sections">
        {playgroundDemos.map((demo) => (
          <a key={demo.id} href={`#${demo.id}`} className="playground-nav__link">
            {demo.title}
          </a>
        ))}
      </nav>

      <div className="playground-demos">
        {playgroundDemos.map((demo) => {
          const Demo = demo.component
          return <Demo key={demo.id} />
        })}
      </div>
    </div>
  )
}
