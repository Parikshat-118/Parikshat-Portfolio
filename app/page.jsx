import FlightDeck from '../components/FlightDeck'
import ProjectArchive from '../components/ProjectArchive'
import Activity from '../components/Activity'
import About from '../components/About'
import Research from '../components/Research'
import Resume from '../components/Resume'
import Contact from '../components/Contact'

export default function Home() {
  return <>
    <FlightDeck />
    <ProjectArchive />
    <About isHome />
    <Activity />
    <Research isHome />
    <Resume isHome />
    <Contact isHome />
  </>
}
