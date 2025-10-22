// import "./App.css";
import { WholeNote } from "./components/Characters/WholeNote/WholeNote";
import { Stave } from "./components/Stave/Stave";

function App() {
  return (
    <>
      <div style={{ marginTop: "5rem" }} />
      <Stave />
      <div style={{ marginTop: "5rem" }} />
      <Stave clef="bass" />
      <WholeNote />
    </>
  );
}

export default App;
