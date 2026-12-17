import { animals } from "../animals";
import Animal from "../components/Animal";

function HomePage() {
  return (
    <div className="animal-list">
      {animals.map((animal) => (
        <Animal key={animal.id} animal={animal} />
      ))}
    </div>
  );
}

export default HomePage;