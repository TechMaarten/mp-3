// src/components/Calculator.tsx
import { useState } from "react";
import "../styles/calculator.css";

export default function Calculator() {
    const [num1, setNum1] = useState<string>("");
    const [num2, setNum2] = useState<string>("");
    const [result, setResult] = useState<number | string>("");

    const calculate = (operation: string) => {
        const n1 = Number(num1);
        const n2 = Number(num2);
        let res: number | string = 0;
        // perform calculations
        switch (operation) {
            case "+": res = n1 + n2; break;
            case "-": res = n1 - n2; break;
            case "*": res = n1 * n2; break;
            case "/": res = n2 !== 0 ? n1 / n2 : "Cannot divide by 0"; break;
            case "^":
                res = 1;
                for (let i = 1; i <= n2; i++) res *= n1;
                break;
            default: res = "";
        }

        setResult(res);
    };

    const clear = () => {
        setNum1("");
        setNum2("");
        setResult("");
    };

    return (
        <section id="calculator">
            <div className="calc-container">
                <h2>JavaScript Calculator</h2>
                <div className="calc-inputs">
                    <div className="calculator-input">
                        <label>First Number:</label>
                        <input value={num1} onChange={(e) => setNum1(e.target.value)} />
                    </div>
                    <div className="calculator-input">
                        <label>Second Number:</label>
                        <input value={num2} onChange={(e) => setNum2(e.target.value)} />
                    </div>
                </div>
                <div className="calc-buttons">
                    <button onClick={() => calculate("+")}>+</button>
                    <button onClick={() => calculate("-")}>-</button>
                    <button onClick={() => calculate("*")}>*</button>
                    <button onClick={() => calculate("/")}>/</button>
                    <button onClick={() => calculate("^")}>^</button>
                    <button onClick={clear}>Clear</button>
                </div>
                <div
                    className="calc-results"
                    style={{ color: typeof result === "number" && result < 0 ? "red" : "white" }}
                >
                    {result}
                </div>
            </div>
        </section>
    );
}
