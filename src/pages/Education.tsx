// src/pages/Education.tsx
import "../styles/styles.css";
import buLogo from "../assets/bu_logo.jpg";

export default function Education() {
    return (
        <div id="responsiveedu">
            <main>
                <div id="edu">
                    <h2><u>Education</u></h2>
                    <p>
                        <em>Boston University College of Arts and Sciences; Boston, MA — May 2026</em><br /><br />
                        <u>Bachelor of Arts in Computer Science</u><br /><br />
                        GPA: Cumulative 3.3 / 4.0
                    </p>
                    <img src={buLogo} alt="BU logo" />
                </div>
            </main>
        </div>
    );
}
