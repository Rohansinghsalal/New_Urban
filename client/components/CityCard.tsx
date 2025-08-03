import { Link } from "react-router-dom";

interface CityCardProps {
  id: string;
  name: string;
  state: string;
  image: string;
}

export function CityCard({ id, name, state, image }: CityCardProps) {
  return (
    <Link to={`/city/${id}`} className="block group">
      <div className="flex flex-col gap-3">
        <div className="w-full aspect-square overflow-hidden">
          <img
            src={image}
            alt={`${name} map`}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-mada font-bold text-xl text-brand-black">
            {name}
          </h3>
          <p className="font-mada text-base text-brand-gray">{state}</p>
        </div>
      </div>
    </Link>
  );
}
