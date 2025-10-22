import TrebleClef from "../../assets/MusicIcons/treble-clef.png";
import BassClef from "../../assets/MusicIcons/bass-clef.png";
import styles from "./Stave.module.css";
import classnames from "classnames";
import { forwardRef } from "react";

interface StaveProps {
  clef?: "treble" | "bass";
}

const CLEFS = {
  treble: TrebleClef,
  bass: BassClef,
};

export const Stave = forwardRef<HTMLDivElement, StaveProps>(
  ({ clef = "treble" }, ref) => {
    return (
      <div className={styles.Stave} ref={ref}>
        <div className={classnames(styles.StaveClef, styles[clef])}>
          <img src={CLEFS[clef]} />
        </div>
        <div className={styles.StaveLine} />
        <div className={styles.StaveLine} />
        <div className={styles.StaveLine} />
        <div className={styles.StaveLine} />
        <div className={styles.StaveLine} />
      </div>
    );
  }
);
