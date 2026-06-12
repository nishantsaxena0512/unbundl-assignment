import "../css/header.css";
import logo from "../assets/logo.png";
import { FaPhoneAlt } from "react-icons/fa";

export default function Header() {
  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header_wrapper">
            <img src={logo} alt="Whistle" className="logo" />

            <a href="tel:01169328350" className="call_btn">
              <FaPhoneAlt />
              <span>01169328350</span>
            </a>
          </div>
        </div>
      </header>

      <div className="offer_bar">
        Starting at <del>Rs 69,999</del>
        <strong> Rs 47,999.</strong> Hurry! Offer ends soon.
      </div>
    </>
  );
}