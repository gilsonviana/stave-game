import { Character } from "../Character";
import WholeNoteIcon from "../../../assets/MusicIcons/whole-note.png";
import styles from "./WholeNote.module.css";

export const WholeNote = () => {
  return (
    <Character>
      <div className={styles.CharacterWholeNote}>
        <img src={WholeNoteIcon} />
      </div>
    </Character>
  );
};
