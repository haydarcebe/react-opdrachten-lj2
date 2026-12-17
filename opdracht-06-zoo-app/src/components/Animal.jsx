import { useNavigate } from "react-router";

function Animal({ animal }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/animal/${animal.id}`)}>
      <img src={animal.image} alt={animal.name} />
      <h2>{animal.name}</h2>
      <p>{animal.description}</p>
    </div>
  );
}

export default Animal;