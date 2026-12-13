import heroImage from '../assets/hero-stage.jpg'

const Header = () => (
  <header className="hero">
    <img
      className="hero-img"
      src={heroImage}
      alt="Two performers on a stage washed in red and violet light, with beams cutting through the dark"
    />
    <div className="hero-inner">
      <h1><span>Code by day.</span> <span>Cues by night.</span></h1>
    </div>
  </header>
)

export default Header
