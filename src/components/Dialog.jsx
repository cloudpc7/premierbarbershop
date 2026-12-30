import { useEffect, useId, useRef } from 'react';
import { animated, useSpring } from '@react-spring/web';
import closeIcon from '../assets/icons/close.svg';
import Heading from './Heading.jsx';
import Icon from './Icon.jsx';
import IconButton from './IconButton.jsx';
import { SPRING } from '../constants/motion.js';
import { classNames } from '../utils/classNames.js';

// --shown goes from 0 (closed) to 1 (open).
const PLACEMENT = {
  center: {
    window: 'm-auto max-h-[calc(100dvh-2rem)] w-[min(100%-2rem,32rem)] translate-y-[calc((1-var(--shown))*1.5rem)] rounded-modal opacity-(--shown)',
    bar: 'py-3 pr-3 pl-(--card-padding)',
    body: 'px-(--card-padding) pt-1 pb-(--card-padding)',
  },
  full: {
    window: 'm-0 h-dvh max-h-none w-full max-w-none translate-x-[calc((1-var(--shown))*100%)]',
    bar: 'bg-bg-surface px-(--container-padding) py-2.5',
    body: 'flex flex-col px-(--container-padding) pt-4 pb-6',
  },
};

// A window over the page. placement: "center", or "full" for one that covers the screen, such as the phone menu.
// header: shown in place of the title, such as the logo. Screen readers still get the title.
// It is the browser's own <dialog>, which keeps the focus inside and gives it back when it closes.
// onClose runs for the close button, Escape and a click beside the window. Set open to false there.
export default function Dialog({ open, onClose, title, header, placement = 'center', className, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const look = PLACEMENT[placement];
  const [style, api] = useSpring(() => ({ '--shown': 0, config: SPRING.open }));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open) {
      if (!dialog.open) dialog.showModal();
      api.start({ '--shown': 1 });
    } else if (dialog.open) {
      // It really closes after it has moved out of sight, unless it opens again before that.
      api.start({ '--shown': 0, onRest: ({ finished }) => finished && dialog.close() });
    }
  }, [open, api]);

  const onCancel = (event) => {
    event.preventDefault(); // Escape closes it at once. This lets it move out of sight first.
    onClose();
  };

  // Some browsers close it themselves when Escape is pressed twice.
  const onDialogClose = () => {
    if (!open || dialogRef.current.open) return;
    api.set({ '--shown': 0 });
    onClose();
  };

  const onBackdropClick = (event) => {
    if (event.target === dialogRef.current) onClose();
  };

  return (
    <animated.dialog
      ref={dialogRef}
      {...(header ? { 'aria-label': title } : { 'aria-labelledby': titleId })}
      onCancel={onCancel}
      onClose={onDialogClose}
      onClick={onBackdropClick}
      style={style}
      className={classNames(
        'surface-reset flex-col overflow-clip bg-bg-page text-text-primary shadow-xl open:flex',
        'backdrop:bg-black/60 backdrop:opacity-(--shown)',
        look.window,
        className,
      )}
    >
      <div className={classNames('flex items-center justify-between gap-4', look.bar)}>
        {header ?? <Heading level={2} size="title" id={titleId}>{title}</Heading>}
        <IconButton label="Close" onClick={onClose}><Icon icon={closeIcon} className="size-6" /></IconButton>
      </div>
      <div className={classNames('min-h-0 flex-1 overflow-y-auto overscroll-contain', look.body)}>{children}</div>
    </animated.dialog>
  );
}
