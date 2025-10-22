import { Character } from "../Character";
import WholeNoteIcon from "../../../assets/MusicIcons/whole-note.png";
import styles from "./WholeNote.module.css";
import { CharacterBase } from "../types";

export const WholeNote = ({ trackRef }: CharacterBase) => {
  return (
    <Character trackRef={trackRef}>
      <div className={styles.CharacterWholeNote}>
        <img src={WholeNoteIcon} />
      </div>
    </Character>
  );
};
