import { asset } from "../lib/assets";
export function Icon({ name, className = "" }) {
  return <img className={className} src={asset(name)} alt="" />;
}
