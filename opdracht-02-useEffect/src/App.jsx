import './App.css'
import Clock from './components/Clock'
import PageTimer from './components/PageTimer'
import WelcomeMessage from './components/WelcomeMessage'

function App() {

  return (
    <section>
      <WelcomeMessage />
      <Clock />
      <PageTimer />
    </section>
  )
}

export default App
