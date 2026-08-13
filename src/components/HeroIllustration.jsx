import floresDecor from "../img/flores.png";

function HeroIllustration() {
  return (
    <>
      <img
        src={floresDecor}
        alt=""
        className="hero-illustration hero-illustration-top"
        aria-hidden="true"
      />
      <img
        src={floresDecor}
        alt=""
        className="hero-illustration hero-illustration-bottom"
        aria-hidden="true"
      />
    </>
  );
}

export default HeroIllustration;