import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Categories } from './components/Categories'
import { Products } from './components/Products'
import { Allies } from './components/Allies'
import { Trust } from './components/Trust'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <Products />
        <Allies />
        <Trust />
      </main>
      <Footer />
    </>
  )
}

export default App
