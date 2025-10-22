import { CharacterBase } from "./types";
import styles from "./Character.module.css";
import { useRef } from "react";

export const Character = ({
  children,
  trackRef,
}: React.PropsWithChildren<CharacterBase>) => {
  const ref = useRef<HTMLDivElement>(null);

  console.log(trackRef);

  return (
    <div ref={ref} className={styles.Character}>
      {children}
    </div>
  );
};
