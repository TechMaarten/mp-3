// src/pages/Leadership.tsx
import "../styles/styles.css";
import nsbeLogo from "../assets/nsbelogo.jpg";
import umojaLogo from "../assets/umoja_logo.jpg";

export default function Leadership() {
    return (
        <div id="responsivelead">
            <main>
                <div id="nsbe">
                    <img src={nsbeLogo} alt="NSBE logo" />
                    <p><strong>National Society of Black Engineers</strong><br />
                        <em>Boston, MA | September 2022 - Present</em></p>
                    <ul>
                        <li>Participated in several networking nights and workshops led by NSBE Boston professionals.</li>
                        <li>Collaborated with NSBE members to gain knowledge and professional experience.</li>
                    </ul>
                </div>

                <div id="umoja">
                    <img src={umojaLogo} alt="Umoja logo" />
                    <p><strong>UMOJA Black Student Union</strong><br />
                        <em>Boston, MA | May 2023 – Present</em></p>
                    <ul>
                        <li>Worked on the e-board to create and run events for Black students on campus.</li>
                        <li>Contacted organizations to host guest speakers and joint events.</li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
