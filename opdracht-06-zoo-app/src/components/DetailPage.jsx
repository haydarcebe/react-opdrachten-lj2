import { useParams } from "react-router";
import { animals } from "../animals";

function DetailPage() {
  const { id } = useParams();
  const animal = animals.find((a) => a.id === Number(id));

  if (!animal) return <p>Dier niet gevonden.</p>;

  return (
    <div className="detail">
      <img src={animal.image} alt={animal.name} />
      <h1>{animal.name}</h1>
      <p><strong>Soort:</strong> {animal.species}</p>
      <p><strong>Leefgebied:</strong> {animal.habitat}</p>
      <p>{animal.description}</p>
    </div>
  );
}

export default DetailPage;