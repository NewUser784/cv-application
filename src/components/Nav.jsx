import siteLogo from "../assets/file-account.svg";

function Nav() {
    return (
        <nav>
            <div className="logo-container">
                <img src={siteLogo} alt="CV Icon" width={60} />
                <div className="logo-text">CV Generator</div>
            </div>
        </nav>
    );
}

export default Nav;