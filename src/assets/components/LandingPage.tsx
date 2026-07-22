import '../style/LandingPage.css';

export default function LandingPage() {



    return (
        <div style={{ display: "flex", flexGrow: "1", flexDirection: "column" }}>
            <div id="jarvis-output"></div>
            <div className="jarvis-input-container">
                <textarea></textarea>
                <button type="submit" className="send-button">Send</button>
            </div>
        </div>
    );
}
