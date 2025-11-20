import { useState } from "react";
import "./SpotlightSection.css";

import logo1 from "../../assets/instagram_images/image1.jpg";
import logo2 from "../../assets/instagram_images/image2.jpg";
import logo3 from "../../assets/instagram_images/image3.jpg";
import logo4 from "../../assets/instagram_images/image4.jpg";

import bw from "../../assets/spotlight/bw.png";
import economic from "../../assets/spotlight/economic.png";
import yourstory from "../../assets/spotlight/yourstory.png";

export default function SpotlightSection() {

  const [activeCity, setActiveCity] = useState("Bangalore");

  return (
    <div className="spot-section">

      <h2 className="spot-title">
        The <span>Spotlight</span>
      </h2>

      <div className="spot-logos">
        <img src={bw} alt="bw" />
        <img src={economic} alt="economic" />
        <img src={yourstory} alt="yourstory" />
      </div>

      <h2 className="spot-subtitle">
        It’s all <span>Happening…</span>
      </h2>

      <div className="insta-grid">
        <img src={logo1} alt="insta1" />
        <img src={logo2} alt="insta2" />
        <img src={logo3} alt="insta3" />
        <img src={logo4} alt="insta4" />
      </div>

      <div className="city-tabs">
        {[
          "Bangalore",
          "Chennai",
          "Coimbatore",
          "Delhi",
          "Gurugram",
          "Hyderabad",
          "Mumbai",
          "Noida",
          "Pune"
        ].map((city) => (
          <button
            key={city}
            className={activeCity === city ? "active" : ""}
            onClick={() => setActiveCity(city)}
          >
            {city}
          </button>
        ))}
      </div>


      {activeCity === "Bangalore" && (
        <div className="city-content">

          <div className="city-col">
            <h3>PG in Bangalore</h3>
            <p>PG in Bellandur</p>
            <p>PG in BTM Layout</p>
            <p>PG in HSR Layout</p>
            <p>PG in JP Nagar</p>
            <p>PG in Koramangala</p>
            <p>PG in Manyata</p>
            <p>PG in Marathahalli</p>
          </div>

          <div className="city-col">
            <h3>Hostels in Bangalore</h3>
            <p>Hostels in Kundalahalli</p>
            <p>Hostels in Maruthi Nagar</p>
            <p>Hostels in Nagavara</p>
            <p>Hostels in SG Palya</p>
            <p>Hostels in Tavarekere</p>
            <p>Hostels in Veerannapalya</p>
          </div>

          <div className="city-col">
            <h3>Rooms for Rent in Bangalore</h3>
            <p>Room for rent in Hoodi</p>
            <p>Room for rent in Koramangala</p>
            <p>Room for rent in RT Nagar</p>
            <p>Room for rent in Sarjapur</p>
            <p>Room for rent in Tanisandra</p>
            <p>Room for rent in Yeshwanthpur</p>
          </div>

          <div className="city-col">
            <h3>Coliving in Bangalore</h3>
            <p>Coliving in Bellandur</p>
            <p>Coliving in BTM Layout</p>
            <p>Coliving in HSR Layout</p>
            <p>Coliving in JP Nagar</p>
            <p>Coliving in Koramangala</p>
            <p>Coliving in Manyata</p>
            <p>Coliving in Marathahalli</p>
          </div>

        </div>
      )}


      {activeCity === "Chennai" && (
        <div className="city-content">

          <div className="city-col">
            <h3>PG in Chennai</h3>
            <p>PG in Adyar</p>
            <p>PG in Anna Nagar</p>
            <p>PG in Iyyappanthangal</p>
            <p>PG in Padur</p>
            <p>PG in Sholinganallur</p>
            <p>PG in Thoraipakkam</p>
            <p>PG in Velachery</p>
          </div>

          <div className="city-col">
            <h3>Hostels in Chennai</h3>
            <p>Hostels in Ambattur</p>
            <p>Hostels in Gerugambakkam</p>
            <p>Hostels in Guindy</p>
            <p>Hostels in Karapakkam</p>
            <p>Hostels in Kotturpuram</p>
            <p>Hostels in Mahindra World City</p>
          </div>

          <div className="city-col">
            <h3>Rooms for Rent in Chennai</h3>
            <p>Room for rent in Nungambakkam</p>
            <p>Room for rent in Pallikaranai</p>
            <p>Room for rent in Perumbakkam</p>
            <p>Room for rent in Perungalathur</p>
          </div>

          <div className="city-col">
            <h3>Coliving in Chennai</h3>
            <p>Coliving in Adyar</p>
            <p>Coliving in Anna Nagar</p>
            <p>Coliving in Iyyappanthangal</p>
            <p>Coliving in Padur</p>
            <p>Coliving in Sholinganallur</p>
            <p>Coliving in Thoraipakkam</p>
            <p>Coliving in Velachery</p>
          </div>

        </div>
      )}


      {activeCity === "Coimbatore" && (
  <div className="city-content">

    <div className="city-col">
      <h3>PG in Coimbatore</h3>
      <p>PG in Avarampalayam</p>
      <p>PG in Eachanari</p>
      <p>PG in Ganapathy</p>
      <p>PG in Gandhipuram</p>
      <p>PG in GN Mills</p>
      <p>PG in Goldwins</p>
      <p>PG in Kalapatti</p>
      <p>PG in Peelamedu</p>
      <p>PG in Saravanampatti</p>
      <p>PG in Sowbakiya Nagar</p>
    </div>

    <div className="city-col">
      <h3>Hostels in Coimbatore</h3>
      <p>Hostels in Avarampalayam</p>
      <p>Hostels in Eachanari</p>
      <p>Hostels in Ganapathy</p>
      <p>Hostels in Gandhipuram</p>
      <p>Hostels in GN Mills</p>
      <p>Hostels in Goldwins</p>
      <p>Hostels in Kalapatti</p>
      <p>Hostels in Peelamedu</p>
      <p>Hostels in Saravanampatti</p>
      <p>Hostels in Sowbakiya Nagar</p>
    </div>
    <div className="city-col">
      <h3>Rooms for Rent in Coimbatore</h3>
      <p>Room for rent in Avarampalayam</p>
      <p>Room for rent in Eachanari</p>
      <p>Room for rent in Ganapathy</p>
      <p>Room for rent in Gandhipuram</p>
      <p>Room for rent in GN Mills</p>
      <p>Room for rent in Goldwins</p>
      <p>Room for rent in Kalapatti</p>
      <p>Room for rent in Peelamedu</p>
      <p>Room for rent in Saravanampatti</p>
      <p>Room for rent in Sowbakiya Nagar</p>
    </div>

    <div className="city-col">
      <h3>Coliving in Coimbatore</h3>
      <p>Coliving in Avarampalayam</p>
      <p>Coliving in Eachanari</p>
      <p>Coliving in Ganapathy</p>
      <p>Coliving in Gandhipuram</p>
      <p>Coliving in GN Mills</p>
      <p>Coliving in Goldwins</p>
      <p>Coliving in Kalapatti</p>
      <p>Coliving in Peelamedu</p>
      <p>Coliving in Saravanampatti</p>
      <p>Coliving in Sowbakiya Nagar</p>
    </div>

  </div>
)}

{activeCity === "Delhi" && (
  <div className="city-content">

    <div className="city-col">
      <h3>PG in Delhi</h3>
      <p>PG in Dwarka</p>
      <p>PG in Laxmi Nagar</p>
      <p>PG in Satya Niketan</p>
    </div>

    <div className="city-col">
      <h3>Hostels in Delhi</h3>
      <p>Hostels in Dwarka</p>
      <p>Hostels in Laxmi Nagar</p>
      <p>Hostels in Satya Niketan</p>
    </div>
    <div className="city-col">
      <h3>Rooms for Rent in Delhi</h3>
      <p>Room for rent in Dwarka</p>
      <p>Room for rent in Laxmi Nagar</p>
      <p>Room for rent in Satya Niketan</p>
    </div>

    <div className="city-col">
      <h3>Coliving in Delhi</h3>
      <p>Coliving in Dwarka</p>
      <p>Coliving in Laxmi Nagar</p>
      <p>Coliving in Satya Niketan</p>
    </div>

  </div>
)}

{activeCity === "Gurugram" && (
  <div className="city-content">

    <div className="city-col">
      <h3>PG in Gurugram</h3>
      <p>PG in DLF Phase 3</p>
      <p>PG in DLF Phase 4</p>
      <p>PG in Kapashera Border</p>
      <p>PG in Sector 17</p>
      <p>PG in Sector 38</p>
      <p>PG in Sector 39</p>
      <p>PG in Sector 48</p>
      <p>PG in Sector 49</p>
      <p>PG in Sector 52</p>
    </div>

    <div className="city-col">
      <h3>Hostels in Gurugram</h3>
      <p>Hostels in DLF Phase 3</p>
      <p>Hostels in DLF Phase 4</p>
      <p>Hostels in Kapashera Border</p>
      <p>Hostels in Sector 17</p>
      <p>Hostels in Sector 38</p>
      <p>Hostels in Sector 39</p>
      <p>Hostels in Sector 48</p>
      <p>Hostels in Sector 49</p>
      <p>Hostels in Sector 52</p>
    </div>

    <div className="city-col">
      <h3>Rooms for Rent in Gurugram</h3>
      <p>Room for rent in DLF Phase 3</p>
      <p>Room for rent in DLF Phase 4</p>
      <p>Room for rent in Kapashera Border</p>
      <p>Room for rent in Sector 17</p>
      <p>Room for rent in Sector 38</p>
      <p>Room for rent in Sector 39</p>
      <p>Room for rent in Sector 48</p>
      <p>Room for rent in Sector 49</p>
      <p>Room for rent in Sector 52</p>
    </div>

    <div className="city-col">
      <h3>Coliving in Gurugram</h3>
      <p>Coliving in DLF Phase 3</p>
      <p>Coliving in DLF Phase 4</p>
      <p>Coliving in Kapashera Border</p>
      <p>Coliving in Sector 17</p>
      <p>Coliving in Sector 38</p>
      <p>Coliving in Sector 39</p>
      <p>Coliving in Sector 48</p>
      <p>Coliving in Sector 49</p>
      <p>Coliving in Sector 52</p>
    </div>

  </div>
)}

{activeCity === "Hyderabad" && (
  <div className="city-content">

    <div className="city-col">
      <h3>PG in Hyderabad</h3>
      <p>PG in Gachibowli</p>
      <p>PG in Gopanpally Gachibowli</p>
      <p>PG in Gowdiloddy</p>
      <p>PG in HITEC City</p>
      <p>PG in Journalist colony</p>
      <p>PG in Kondapur</p>
      <p>PG in KPHB</p>
      <p>PG in Lanco Hills Manikonda</p>
      <p>PG in Madhapur</p>
      <p>PG in Manikonda</p>
      <p>PG in Miyapur</p>
      <p>PG in Serilingampally</p>
    </div>
    <div className="city-col">
      <h3>Hostels in Hyderabad</h3>
      <p>Hostels in Gachibowli</p>
      <p>Hostels in Gopanpally Gachibowli</p>
      <p>Hostels in Gowdiloddy</p>
      <p>Hostels in HITEC City</p>
      <p>Hostels in Journalist colony</p>
      <p>Hostels in Kondapur</p>
      <p>Hostels in KPHB</p>
      <p>Hostels in Lanco Hills Manikonda</p>
      <p>Hostels in Madhapur</p>
      <p>Hostels in Manikonda</p>
      <p>Hostels in Miyapur</p>
      <p>Hostels in Serilingampally</p>
    </div>

    <div className="city-col">
      <h3>Rooms for Rent in Hyderabad</h3>
      <p>Room for rent in Gachibowli</p>
      <p>Room for rent in Gopanpally Gachibowli</p>
      <p>Room for rent in Gowdiloddy</p>
      <p>Room for rent in HITEC City</p>
      <p>Room for rent in Journalist colony</p>
      <p>Room for rent in Kondapur</p>
      <p>Room for rent in KPHB</p>
      <p>Room for rent in Lanco Hills Manikonda</p>
      <p>Room for rent in Madhapur</p>
      <p>Room for rent in Manikonda</p>
      <p>Room for rent in Miyapur</p>
      <p>Room for rent in Serilingampally</p>
    </div>

    <div className="city-col">
      <h3>Coliving in Hyderabad</h3>
      <p>Coliving in Gachibowli</p>
      <p>Coliving in Gopanpally Gachibowli</p>
      <p>Coliving in Gowdiloddy</p>
      <p>Coliving in HITEC City</p>
      <p>Coliving in Journalist colony</p>
      <p>Coliving in Kondapur</p>
      <p>Coliving in KPHB</p>
      <p>Coliving in Lanco Hills Manikonda</p>
      <p>Coliving in Madhapur</p>
      <p>Coliving in Manikonda</p>
      <p>Coliving in Miyapur</p>
      <p>Coliving in Serilingampally</p>
    </div>

  </div>
)}

{activeCity === "Mumbai" && (
  <div className="city-content">
    <div className="city-col">
      <h3>PG in Mumbai</h3>
      <p>PG in Andheri East</p>
      <p>PG in BKC Mumbai</p>
      <p>PG in Chembur</p>
      <p>PG in JB Nagar Andheri</p>
      <p>PG in Kurla West</p>
      <p>PG in Malad</p>
      <p>PG in Navi Mumbai</p>
      <p>PG in Santacruz</p>
      <p>PG in Santacruz West</p>
      <p>PG in Sion</p>
      <p>PG in Wadala</p>
    </div>

    <div className="city-col">
      <h3>Hostels in Mumbai</h3>
      <p>Hostels in Andheri West</p>
      <p>Hostels in BKC Mumbai</p>
      <p>Hostels in Chandivali</p>
      <p>Hostels in Kurla West</p>
      <p>Hostels in Mulund West</p>
      <p>Hostels in Saki Naka</p>
      <p>Hostels in Sion</p>
      <p>Hostels in Turbhe</p>
    </div>

    <div className="city-col">
      <h3>Rooms for Rent in Mumbai</h3>
      <p>Room for rent in Bhandup West</p>
      <p>Room for rent in BKC Mumbai</p>
      <p>Room for rent in Ghatkopar</p>
      <p>Room for rent in Kurla</p>
      <p>Room for rent in Powai</p>
      <p>Room for rent in Saki Naka</p>
      <p>Room for rent in Santacruz West</p>
      <p>Room for rent in Sion</p>
      <p>Room for rent in Turbhe</p>
    </div>

    <div className="city-col">
      <h3>Coliving in Mumbai</h3>
      <p>Coliving in Andheri East</p>
      <p>Coliving in BKC Mumbai</p>
      <p>Coliving in Chembur</p>
      <p>Coliving in JB Nagar Andheri</p>
      <p>Coliving in Kurla West</p>
      <p>Coliving in Malad</p>
      <p>Coliving in Navi Mumbai</p>
      <p>Coliving in Santacruz</p>
      <p>Coliving in Santacruz West</p>
      <p>Coliving in Sion</p>
      <p>Coliving in Wadala</p>
    </div>

  </div>
)}


{activeCity === "Noida" && (
  <div className="city-content">

    <div className="city-col">
      <h3>PG in Noida</h3>
      <p>PG in Sector 62</p>
      <p>PG in Sector 63</p>
      <p>PG in Sector 15</p>
      <p>PG in Sector 18</p>
      <p>PG in Sector 126</p>
      <p>PG in Sector 135</p>
      <p>PG in Sector 142</p>
    </div>

    <div className="city-col">
      <h3>Hostels in Noida</h3>
      <p>Hostels in Sector 62</p>
      <p>Hostels in Sector 63</p>
      <p>Hostels in Sector 15</p>
      <p>Hostels in Sector 18</p>
      <p>Hostels in Sector 126</p>
      <p>Hostels in Sector 135</p>
      <p>Hostels in Sector 142</p>
    </div>

    <div className="city-col">
      <h3>Rooms for Rent in Noida</h3>
      <p>Room for rent in Sector 62</p>
      <p>Room for rent in Sector 63</p>
      <p>Room for rent in Sector 15</p>
      <p>Room for rent in Sector 18</p>
      <p>Room for rent in Sector 126</p>
      <p>Room for rent in Sector 135</p>
      <p>Room for rent in Sector 142</p>
    </div>

    <div className="city-col">
      <h3>Coliving in Noida</h3>
      <p>Coliving in Sector 62</p>
      <p>Coliving in Sector 63</p>
      <p>Coliving in Sector 15</p>
      <p>Coliving in Sector 18</p>
      <p>Coliving in Sector 126</p>
      <p>Coliving in Sector 135</p>
      <p>Coliving in Sector 142</p>
    </div>

  </div>
)}

{activeCity === "Pune" && (
  <div className="city-content">

    <div className="city-col">
      <h3>PG in Pune</h3>
      <p>PG in Hinjewadi</p>
      <p>PG in Wakad</p>
      <p>PG in Baner</p>
      <p>PG in Balewadi</p>
      <p>PG in Kothrud</p>
      <p>PG in Viman Nagar</p>
      <p>PG in Kharadi</p>
    </div>

    <div className="city-col">
      <h3>Hostels in Pune</h3>
      <p>Hostels in Hinjewadi</p>
      <p>Hostels in Wakad</p>
      <p>Hostels in Baner</p>
      <p>Hostels in Balewadi</p>
      <p>Hostels in Kothrud</p>
      <p>Hostels in Viman Nagar</p>
      <p>Hostels in Kharadi</p>
    </div>

    <div className="city-col">
      <h3>Rooms for Rent in Pune</h3>
      <p>Room for rent in Hinjewadi</p>
      <p>Room for rent in Wakad</p>
      <p>Room for rent in Baner</p>
      <p>Room for rent in Balewadi</p>
      <p>Room for rent in Kothrud</p>
      <p>Room for rent in Viman Nagar</p>
      <p>Room for rent in Kharadi</p>
    </div>

    <div className="city-col">
      <h3>Coliving in Pune</h3>
      <p>Coliving in Hinjewadi</p>
      <p>Coliving in Wakad</p>
      <p>Coliving in Baner</p>
      <p>Coliving in Balewadi</p>
      <p>Coliving in Kothrud</p>
      <p>Coliving in Viman Nagar</p>
      <p>Coliving in Kharadi</p>
    </div>

  </div>
)}



    </div>
  );
}
