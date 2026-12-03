import { useParams } from "react-router";
import { getUrl } from "./components/urlStorage";

function Redirect() {
  const param = useParams();

  return <h1> {getUrl(param.identifier)}</h1>;
}

export default Redirect;
