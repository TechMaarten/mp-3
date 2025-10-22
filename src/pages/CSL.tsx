// src/pages/CSL.tsx
import "../styles/styles.css";

export default function CSL() {
    return (
        <div id="responsivecsl">
            <main>
                <div id="course">
                    <h2><u>Courses</u></h2>
                    <ul>
                        <li>Algorithms and Data Structures</li>
                        <li>Combinatoric Structures</li>
                        <li>Computer Systems</li>
                        <li>Web Programming</li>
                        <li>Probability in Computing</li>
                        <li>Concepts of Programming Languages</li>
                    </ul>
                </div>
                <div id="skills">
                    <h2><u>Skills / Certifications</u></h2>
                    <table>
                        <tr>
                            <td>Java, Python, HTML, C, SQL, OCaml</td>
                            <td>CSS, React, NumPy, Jupyter, LLMs</td>
                        </tr>
                        <tr>
                            <td>Adobe Photoshop, Premiere Pro, Illustrator</td>
                            <td>Microsoft Excel, Microsoft Word</td>
                        </tr>
                    </table>
                </div>
                <div id="lang">
                    <h2><u>Languages</u></h2>
                    <ol>
                        <li><em>English</em></li>
                        <li><em>Portuguese-based Creole</em></li>
                        <li><em>Spanish</em></li>
                    </ol>
                </div>
            </main>
        </div>
    );
}
