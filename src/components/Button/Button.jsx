import "./Button.scss";

function Button({variant="yellow"}) {
  return <button className={`button ${variant === "yellow" ? "button--yellow" : "button--red" }`}>Learn More</button>;
}

export default Button;
