import { Link } from 'react-router-dom';

export default function PageHeader({ title, backTo, backLabel = 'Kembali' }) {
  return (
    <div className="mb-6 flex w-full items-center justify-between text-xl lg:w-[90%]">
      <p>{title}</p>
      {backTo && (
        <Link className="rounded-md bg-blue-500 px-3 py-1 text-base text-white" to={backTo}>
          {backLabel}
        </Link>
      )}
    </div>
  );
}
