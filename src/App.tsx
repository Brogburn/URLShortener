import Alert from "./components/Alert";
import { useState } from "react";
import InputGroup from "./components/InputGroup";
import { setUrlStorage } from "./components/urlStorage";

function App() {
  const [alertVisible, setAlertVisibility] = useState(false);

  const [urlVisible, setURLVisbility] = useState(false);

  const [longURL, setMessage] = useState("");

  const [shortURL, setURL] = useState("");

  async function generateURLIdentifier(message: string) {
    const encoder = new TextEncoder().encode(message);
    const hashURL = await crypto.subtle.digest("SHA-256", encoder);
    const hashArray = Array.from(new Uint8Array(hashURL));
    const hashHex = hashArray
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return hashHex.slice(0, 10);
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(event.target.value);
  };

  const onSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (longURL.trim().length !== 0) {
      const identifier = await generateURLIdentifier(longURL);
      setAlertVisibility(false);
      setURL(window.location.host + "/" + identifier);
      setURLVisbility(true);
      setUrlStorage(identifier, longURL);
    } else {
      setAlertVisibility(true);
      setURLVisbility(false);
    }
  };

  return (
    <div>
      <h1>Input URL:</h1>
      <InputGroup
        color="primary"
        onSubmit={onSubmit}
        handleChange={handleChange}
        title="URL"
        value={longURL}
      ></InputGroup>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>Field is blank</Alert>
      )}
      {urlVisible && shortURL}
    </div>
  );
}

export default App;
