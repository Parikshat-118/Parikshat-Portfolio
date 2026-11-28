import {Icon} from './Icons'
export default function Footer(){return (    <footer>
      <span className="micro">© 2026 PARIKSHAT SINGH</span>
      <details className="credits"><summary>Image credits</summary><p>
        <a href="https://esawebb.org/images/weic2216b/">Pillars of Creation (full view)</a> and <a href="https://esawebb.org/images/weic2216a/">cropped view</a> by NASA, ESA, CSA, STScI, J. DePasquale, A. Koekemoer, and A. Pagan.
        {' '}<a href="https://esawebb.org/images/weic2212a/">Tarantula Nebula</a> by NASA, ESA, CSA, and STScI.
        {' '}<a href="https://esawebb.org/images/weic2205a/">Cosmic Cliffs</a> by NASA, ESA, CSA, and STScI.
        {' '}<a href="https://esahubble.org/images/heic2007a/">Cosmic Reef</a> by NASA, ESA, and STScI.
        {' '}<a href="https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/">Earthrise</a> by NASA/Bill Anders.
        {' '}<a href="https://images.nasa.gov/details/as17-140-21494">Apollo 17 rover</a> by NASA/JSC.
        {' '}Moon texture from the <a href="https://svs.gsfc.nasa.gov/4720/">NASA CGI Moon Kit</a>.
        {' '}<a href="https://www.eso.org/public/images/eso0932a/">Milky Way panorama</a> by ESO/S. Brunier, adapted with a blue, violet, and amber color grade under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
        {' '}Project screenshots from Parikshat’s repositories and demos.
      </p></details>
      <a className="top-link" href="#top">Back to top <Icon name="upRight" size={14} /></a>
    </footer>)}
