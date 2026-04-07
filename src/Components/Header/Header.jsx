import reactImg from '../../assets/react-core-concepts.png';
import './Header.css';

export default function Header() {
  const arrayDescriptions = ["Fundamental", "Core", "Crucial"];
  const genRandomIndex = (max) => Math.floor(Math.random() * (max + 1));
  const description = genRandomIndex(arrayDescriptions.length - 1);
  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {arrayDescriptions[description]} React concepts you will need for almost any app you are
        going to build!
      </p>
    </header>
  );
}