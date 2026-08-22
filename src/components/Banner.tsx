import { ButtonComponent } from "./Button";
import { OptionComponent } from "./Option";

export const Navbar = () => {
    return (
        
            <nav className="Navbar">

                <h3>Uber Eats</h3>
                <div>
                    <ButtonComponent buttonText="Log in" />
                    <ButtonComponent buttonText="Sign up" />
                </div>

                
            </nav>
       
    );
};

export const OrderBar = () => {

    return (

            <section className="OrderBar">

                <h1>Order food near you</h1>

                <div>

                <input type="text" placeholder="Enter address"/>
                
                <select>
                    <OptionComponent optionText="Deliver now" />
                    <OptionComponent optionText="Schedule for later" />
                </select>

                <ButtonComponent buttonText="Search here" />
                </div>

            </section>

    );
};