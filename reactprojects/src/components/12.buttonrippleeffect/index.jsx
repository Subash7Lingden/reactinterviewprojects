import { useEffect, useState } from "react";
import './ripple.css';

function ButtonRippleEffect() {
  const [isRipplingEffect, setIsRipplingEffect] = useState(true);
  const [cordinates, setCordinates] = useState({ x: -1, y: -1 });

  function handleRippleEffect(event) {
    console.log(
      event.target.getBoundingClientRect(),
      event.clientX,
      event.clientY,
    );
    const rect = event.currentTarget.getBoundingClientRect();
    setCordinates({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  }

  useEffect(() => {
    if (cordinates.x !== -1 && cordinates.y !== -1) {
      setIsRipplingEffect(true);
      setTimeout(() => setIsRipplingEffect(false), 300);
    } else {
      setIsRipplingEffect(false);
    }
  }, [cordinates]);

  useEffect(() => {
    if (!isRipplingEffect) setCordinates({ x: -1, y: -1 });
  }, [isRipplingEffect]);

  console.log(cordinates, isRipplingEffect);

  return (
    <div className="ripple-effect-container">
      <h1>Button Ripple Effect </h1>
      <button className="ripple-btn" onClick={handleRippleEffect}>
        {isRipplingEffect ? (
          <span
            className="ripple-inner-span"
            style={{ left: cordinates.x, top: cordinates.y }}
          ></span>
        ) : null}
        Click Button to See Ripple Effect
      </button>
    </div>
  );
}
export default ButtonRippleEffect;
