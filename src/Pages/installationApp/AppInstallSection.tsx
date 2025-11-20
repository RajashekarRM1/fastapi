import "./AppInstallation.css";
import qr from "/installation/qr.jpg";
import mobile from "/installation/mobile.png";

function SectionApp() {
  return (
    <div className="app-section">

      <div className="app-left">

        <h1 className="app-title">
          Install The App for <br />
          <span>Personalised Offers!</span>
        </h1>

        <div className="qr-row">

          <div className="qr-wrapper">
            <div className="qr-inner">
              <img src={qr} alt="qr" className="qr-img" />
              <div className="scanner"></div>
            </div>
          </div>

          <div className="qr-text">
            <p className="qr-main">
              Scan the QR <br /> to install the app!
            </p>

            <p className="app-download">
              Or Click to Download the <br />
              <span className="zolo-app">Zolo App</span>
              <span className="store-icons"> 🍎 | ▶️ </span>
            </p>
          </div>

        </div>

      </div>

      <div className="app-right">
        <img src={mobile} alt="phone" className="phone-img" />
      </div>

    </div>
  );
}

export default SectionApp;
