import { Character } from "../Character";
import WholeNoteIcon from "../../../assets/MusicIcons/whole-note.png";
import styles from "./WholeNote.module.css";
import { CharacterBase } from "../types";

export const WholeNote = ({ track }: CharacterBase) => {
  return (
    <Character track={track}>
      <div className={styles.CharacterWholeNote}>
        <img src={WholeNoteIcon} />
      </div>
    </Character>
  );
};
