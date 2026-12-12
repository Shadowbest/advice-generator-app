import { useState, useEffect } from "react";
import Button from "./Button.jsx";
import mobileSeparator from "../assets/images/pattern-divider-mobile.svg";
import desktopSeparator from "../assets/images/pattern-divider-desktop.svg";
import diceIcon from "../assets/images/icon-dice.svg";

const baseUrl = "https://api.adviceslip.com/advice";

export default function AdviceGenerator() {
  const [adviceSlip, setAdviceSlip] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAdvice = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(baseUrl, {
        cache: "no-store", // Force firefox to pull a fresh response
      });

      if (!response.ok) {
        throw new Error("Could not fetch advice");
      }

      const data = await response.json();
      setAdviceSlip(data);
      setError("");
    } catch (er) {
      console.log(er);
      setError("Couldn't generate advice");
      setAdviceSlip(null);
    }
    finally {
      setIsLoading(false);
    }
  };

  // fetch advice at first render
  useEffect(() => {
    fetchAdvice();
  }, []);

  const hasError = error.length > 0;

  return (
    <article className="advice-card" aria-live="polite" aria-busy={isLoading}>
      {!hasError && adviceSlip && <h2 className="advice-id">Advice {"#"}{adviceSlip?.slip?.id}</h2>}
      
      {isLoading ? (
        <p className="advice-quote">Generating Advice...</p>
      ) : hasError ? (
        <p className="advice-quote">{error}</p> 
      ) : (
        <p className="advice-quote">
          <q>{adviceSlip?.slip?.advice}</q>
        </p>
      )}

      <div role="separator" className="separator">
        <picture>
          <source media="(width <= 600px)" srcSet={mobileSeparator} />
          <img alt="" src={desktopSeparator} />
        </picture>
      </div>

      <Button disabled={isLoading} onClick={fetchAdvice}>
        <span className="sr-only">Generate Advice</span>
        <img alt="dice icon" src={diceIcon} aria-hidden="true" />
      </Button>
    </article>
  );
}