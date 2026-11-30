import './App.css'
import Clock from './components/Clock'
import PageTimer from './components/PageTimer'
import WelcomeMessage from './components/WelcomeMessage'
import DayQuote from './components/DayQuote'

function App() {

  return (
    <section>
      <WelcomeMessage />
      <DayQuote />
      <Clock />
      <PageTimer />
    </section>
  )
}

export default App
