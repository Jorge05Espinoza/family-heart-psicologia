import { PopupButton } from "react-calendly";

const CALENDLY_URL = "https://calendly.com/jorgee200105/30min";

function AgendarButton({ className, styles, text = "Agendar una cita" }) {
  return (
    <PopupButton
      url={CALENDLY_URL}
      rootElement={document.getElementById("root")}
      text={text}
      className={className}
      styles={styles}
    />
  );
}

export default AgendarButton;