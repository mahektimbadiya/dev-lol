import React from "react";
import "./heroSection.scss"
import logo1 from "../../../assets/logos/logo1.png"
import logo2 from "../../../assets/logos/logo2.png"
import logo3 from "../../../assets/logos/logo3.png"
import logo4 from "../../../assets/logos/logo4.png"
import logo5 from "../../../assets/logos/logo5.png"
import logo6 from "../../../assets/logos/logo6.png"
import image1 from "../../../assets/images/Image1.png"
import image2 from "../../../assets/images/Image2.png"

export default function HeroSection(){
    return(
        <div className="BackGround-Color">
            <div className="Container">
                <div className="Grid-Container">
                    <div className="Lol-Grid">
                        <div className="Lol-img-1">
                            <img src={logo1} alt="logo"></img>
                        </div>
                        <div className="Lol-text-1">
                            <h1>If you're reading this you're still alive. Life is short! Do something fun!</h1>
                        </div>
                        <div className="Lol-button">
                            <button>
                                <span>Begin! Do something fun</span>
                                <img src={logo3} alt="logo"></img>
                            </button>
                        </div>
                        <div className="Lol-img-2">
                            <img src={logo2} alt="logo"></img>
                        </div>
                    </div>
                    <div className="Lol-Grid">
                        <div className="Image-Alignment">
                            <div className="First-Image">
                                <div className="Extra-img-1">
                                    <img src={logo6} alt="logo6"></img>
                                </div>
                                <img src={image1} alt="image1"></img>
                                <div className="Half-Round">
                                    <img src={logo4} alt="logo4"></img>
                                </div>
                                <div className="Bolt-Round">
                                    <img src={logo5} alt="logo5"></img>
                                </div>
                            </div>
                            <div className="Second-Image">
                                <img src={image2} alt="image2"></img>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}