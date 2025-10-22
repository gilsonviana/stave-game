import { CharacterBase } from "./types";
import styles from "./Character.module.css";
import { useRef } from "react";
import { KeyboardListeners } from "../KeyboardListerners/KeyboardListeners";

export const Character = ({
  children,
  track,
}: React.PropsWithChildren<CharacterBase>) => {
  const ref = useRef<HTMLDivElement>(null);

  if (!track) {
    return null;
  }

  const handleArrowDown = () => {
    if (!ref?.current) return;
    ref.current.style.top = `${parseInt(ref.current.style.top || "0") + 10}px`;
  }

  return (
    <KeyboardListeners ref={ref} arrowDown={handleArrowDown} arrowUp={() => console.log('arrow up pressed')}>
      <div ref={ref} className={styles.Character} style={{ top: track.top, left: track.left + track.width / 8 }}>
        {children}
      </div>
    </KeyboardListeners>
  );
};
