import './App.css';
import { Camera } from './components/Camera';

function App() {

  return (
    <>
      <section id="center">
        <div>
          <h1>Aprende LSE</h1>
          <p>
            Una plataforma para aprender lengua de signos española
          </p>
        </div>
      </section>
      <Camera />
    </>
  )
}

export default App
