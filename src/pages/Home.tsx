// src/pages/Home.tsx
import "../styles/styles.css";
import profilePic from "../assets/NewLinkedInPhoto.jpg";

export default function Home() {
    return (
        <div id="responsivehome">
            <main>
                <img src={profilePic} alt="Photo of Me" />
                <div id="homep">
                    <h2><u>Home</u></h2>
                    <p>
                        Welcome to my online resume. My name is <strong>Maarten Lopes</strong>, and I am a
                        fourth year computer science major at Boston University.<br />
                        Here you will find information about my{" "}
                        <a href="/experience">Experience</a> and{" "}
                        <a href="/projects">Projects</a>.
                    </p>
                </div>
            </main>
        </div>
    );
}
