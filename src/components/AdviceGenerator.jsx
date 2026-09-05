import Button from "./Button.jsx";
import mobileSeparator from "../assets/images/pattern-divider-mobile.svg";
import desktopSeparator from "../assets/images/pattern-divider-desktop.svg";
import diceIcon from "../assets/images/icon-dice.svg";

export default function AdviceGenerator() {
  return (
    <article className="advice-card">
      <h2 className="advice-id">Advice {"#"}117</h2>

      <p className="advice-quote">
        <q>It is easy to sit up and take notice, what's difficult is getting up and taking action.</q>
      </p>

      <div role="separator" className="separator">
        <picture>
          <source media="(width <= 600px)" srcSet={mobileSeparator} />
          <img alt="" src={desktopSeparator} />
        </picture>
      </div>

      <Button>
        <span className="sr-only">Generate Advice</span>
        <img alt="dice icon" src={diceIcon} aria-hidden="true" />
      </Button>
    </article>
  );
}