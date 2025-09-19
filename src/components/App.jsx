import Nav from "./Nav";
import Content from "./Content";
import Footer from "./Footer";
import FormContainer from "./Form";
import "../styles/reset.css";
import "../styles/mainLayout.css";

function App() {
    return (
        <>
            <Nav />
            <Content>
                <FormContainer />
            </Content>
            <Footer />
        </>
    );
}

export default App;