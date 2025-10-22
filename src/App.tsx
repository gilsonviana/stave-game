import { useMemo, useRef } from "react";
import { WholeNote } from "./components/Characters/WholeNote/WholeNote";
import { Stave } from "./components/Stave/Stave";

function App() {
  const trebleStave = useRef<HTMLDivElement>(null);

  const trebleTrack = useMemo(() => {
    return trebleStave.current?.getBoundingClientRect();
  }, [trebleStave.current]);

  return (
    <>
      <div style={{ marginTop: "5rem" }} />
      <Stave ref={trebleStave} />
      <div style={{ marginTop: "5rem" }} />
      <Stave clef="bass" />
      <WholeNote track={trebleTrack} />
    </>
  );
}

export default App;
