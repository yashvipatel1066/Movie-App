import cards from "../../assets/cards.png";
import "./Footer.css";

export const Footer = () => {
    return(
        <>
            <footer className="footer">
                <div className="footer-first">
                    <div className="cards">
                        <div className="logo">
                            <h1>Movie-Mate</h1>
                        </div>
                        <p>Welcome to our MovieMate</p>
                        <div className="cards-img">
                            <img src={cards} alt="cards"/>
                        </div>
                    </div>
                    <div className="card-2">
                        <a href="#">FAQ</a>
                        <a href="">Investor Relations</a>
                        <a href="">Privacy</a>
                        <a href="">Speed Test</a>
                    </div>
                     <div className="card-3">
                        <a href="">Help Centre</a>
                        <a href="">Legal Notices</a>
                        <a href="">Terms of Use</a>
                        <a href="">Only on Moviemate</a>
                    </div>
                     <div className="card-4">
                        <a href="">Account</a>
                        <a href="">Ways to Watch</a>
                        <a href="">Corporate Information</a>
                        <input type="text" placeholder="your Email" className="input-filed"/>
                    </div>
                </div>
                <div className="footer-second">
                    <p>Design and code by Yashvi Patel </p>
                </div>
                
            </footer>
        </>
    )
};