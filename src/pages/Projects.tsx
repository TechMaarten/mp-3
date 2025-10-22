// src/pages/Projects.tsx
import "../styles/styles.css";
import Calculator from "../components/Calculator";

export default function Projects() {
    return (
        <div id="responsivepro">
            <main>
                <div id="proj">
                    <h2><u>Projects</u></h2>
                    <table>
                        <tr>
                            <th>Artificial Intelligence for Energy Justice</th>
                            <th>STRUDEL</th>
                            <th>Blackjack</th>
                        </tr>
                        <tr>
                            <td>Written in Python and HTML. Leveraged LLMs and HPC to create a chatbot that answers energy justice-related questions.</td>
                            <td>Collaborated with designers and engineers to build a full-stack site using React, Java, and SQL. Created a custom API and integrated external APIs.</td>
                            <td>Written in Java. Simulated a Blackjack game with an AI dealer to play against the user.</td>
                        </tr>
                    </table>
                </div>
                <Calculator />
            </main>
        </div>
    );
}
