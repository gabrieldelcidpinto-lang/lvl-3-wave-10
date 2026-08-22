import { Navbar } from  "./components/Banner";
import { OrderBar } from "./components/Banner";
import { InfoCard } from "./components/InfoCard";
import CookingImage from "./assets/johnathan-macedo-4NQEvxW2_4w-unsplash.jpg";
import "./App.css";


function App() {
    return (
        <>
        <Navbar />
        <OrderBar />
        <InfoCard 
            infoText="Your restaurant, delivered"
            img={CookingImage}/>
        </>
    );
}

export default App