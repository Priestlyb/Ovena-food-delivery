import { useState, useEffect } from "react";
import "./BottomToTop.css";
import Arrow_U_LeftUp from "../../assets/Arrow_U_LeftUp.svg";

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button className="BottomToTop" onClick={scrollToTop}>
          <img src={Arrow_U_LeftUp} alt="Arrow Up Left" />
        </button>
      )}
    </>
  );
}

export default BackToTop;
