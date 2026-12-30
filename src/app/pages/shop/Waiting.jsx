import Pole from '../../../components/Pole.jsx';

// Shown while something loads. children: what, such as "Opening your bookings..."
export default function Waiting({ children }) {
  return (
    <div role="status" className="flex flex-col gap-4">
      <p className="text-subdued">{children}</p>
      <Pole className="rounded-full" />
    </div>
  );
}
