import "../style/JHeader.css"

/**
 * Component that provides header for the landing page.
 * Header contains site title (Jarvis), and app version (1.0)
 * In the future, this will contain app navigation links.
 */
export default function JHeader() {
    return <header>
        <div className="flexrow headerbox">
            <div className="flexcol">
                <div className="title">JARVIS</div>
                <div className="subtitle">v1.0</div>
            </div>
            <div className="flexgrow">

            </div>
        </div>
    </header>
}
