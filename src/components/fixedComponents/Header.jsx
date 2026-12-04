import Navigation from "./Navigation";

const Header = (props) => {
    return (
        <header className="bg-dark text-light mb-4 sticky-top">
          
            <Navigation onSearch={props.onSearch}/>

        </header>
    )
}
export default Header;