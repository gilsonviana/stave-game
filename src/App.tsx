import { useRef } from "react";
import { WholeNote } from "./components/Characters/WholeNote/WholeNote";
import { Stave } from "./components/Stave/Stave";

function App() {
  const trebleStave = useRef(null);

  console.log({ trebleStave });

  return (
    <>
      <div style={{ marginTop: "5rem" }} />
      <Stave ref={trebleStave} />
      <div style={{ marginTop: "5rem" }} />
      <Stave clef="bass" />
      <WholeNote trackRef={trebleStave} />
    </>
  );
}

export default App;
