import {Icon} from './Icons'
export default function Footer(){return (    <footer>
      <span className="micro">© 2026 PARIKSHAT SINGH</span>
      <details className="credits"><summary>Image credits</summary><p>
        Lunar landing artwork generated for this portfolio. <a href="https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/">Earthrise</a> by NASA/Bill Anders.
        {' '}<a href="https://images.nasa.gov/details/as17-140-21494">Apollo 17 rover</a> by NASA/JSC.
        {' '}Moon texture from the <a href="https://svs.gsfc.nasa.gov/4720/">NASA CGI Moon Kit</a>.
        {' '}Project screenshots from Parikshat’s repositories and demos.
      </p></details>
      <a className="top-link" href="#top">Back to top <Icon name="upRight" size={14} /></a>
    </footer>)}