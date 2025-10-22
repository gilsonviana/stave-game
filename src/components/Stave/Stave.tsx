import TrebleClef from "../../assets/MusicIcons/treble-clef.png";
import BassClef from "../../assets/MusicIcons/bass-clef.png";
import styles from "./Stave.module.css";

interface StaveProps {
  clef: "treble" | "bass";
}

const CLEFS = {
  treble: TrebleClef,
  bass: BassClef,
};

export const Stave = ({ clef = "treble" }: StaveProps) => {
  return (
    <div className={styles.Stave}>
      <div className={styles.StaveClef}>
        <img src={CLEFS[clef]} />
      </div>
      <div className={styles.StaveLine} />
      <div className={styles.StaveLine} />
      <div className={styles.StaveLine} />
      <div className={styles.StaveLine} />
      <div className={styles.StaveLine} />
    </div>
  );
};
