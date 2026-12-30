import Collapse from './Collapse.jsx';

// The message under a field. Say how to fix it, such as "Enter a phone number with 10 digits".
// Its red is hard to read on dark or colored sections, so put forms on surface="page" or "muted".
export default function FieldError({ id, children }) {
  return (
    <Collapse open={Boolean(children)}>
      <p id={id} role="alert" className="field-error pt-1.5">{children}</p>
    </Collapse>
  );
}
