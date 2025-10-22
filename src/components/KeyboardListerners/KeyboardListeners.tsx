import { forwardRef, PropsWithChildren, useEffect } from "react";

interface KeyboardListenersProps {
    arrowDown?: (event: KeyboardEvent) => void;
    arrowUp?: (event: KeyboardEvent) => void;
}

export const KeyboardListeners = forwardRef<HTMLDivElement, PropsWithChildren<KeyboardListenersProps>>(({ arrowDown, arrowUp, children }, ref) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            switch (event.key) {
                case "ArrowDown":
                    arrowDown?.(event);
                    break;
                case "ArrowUp":
                    arrowUp?.(event);
                    break;
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [ref]);

    return <>{children}</>;
});
