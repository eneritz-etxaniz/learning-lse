import './App.css';
import { Camera } from './components/Camera';
import { texts } from './i18n/texts';

function App() {

  return (
    <>
      <section id="center">
        <div>
          <h1>{texts.app.title}</h1>
          <p>{texts.app.subtitle}</p>
        </div>
      </section>
      <Camera />
    </>
  )
}

export default App
