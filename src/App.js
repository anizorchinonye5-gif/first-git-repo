import logo from './logo.svg';
import './App.css';
import ProfileCard from './ProfileCard';


  function Header() {
    return (
      <h1>Welcome to React</h1>
    );
  }
  function Footer() {
    return (
      <h1>I am so beautiful</h1>
    );
  }
  
function App() {
  return(
    <div>
      <Header />
      <ProfileCard />
      <Footer />
    </div>
  );
}
export default App;
