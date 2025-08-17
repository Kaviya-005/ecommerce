import { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    home();
  }, []);

  function home() {
    document.getElementById("boo").style.display = "none";
    document.getElementById("hp").style.display = "none";
    document.getElementById("earbuds").style.display = "none";
    document.getElementById("boult").style.display = "none";
    document.querySelector(".crops").style.display = "none";
    document.querySelector(".tops").style.display = "none";
    document.getElementById("ex1").style.display = "none";
    document.getElementById("ex2").style.display = "none";
    document.getElementById("ex3").style.display = "none";
  }

  function searchItems() {
    let value = document.getElementById("selectvalue").value;
    let b = document.getElementById("boo");
    let h = document.getElementById("hp");
    let e = document.getElementById("earbuds");
    let bo = document.getElementById("boult");
    let ho = document.getElementById("homes");
    let c = document.querySelector(".crops");
    let t = document.querySelector(".tops");
    let e1 = document.getElementById("ex1");
    let e2 = document.getElementById("ex2");
    let e3 = document.getElementById("ex3");

    b.style.display = "none";
    h.style.display = "none";
    e.style.display = "none";
    bo.style.display = "none";
    ho.style.display = "none";
    c.style.display = "none";
    t.style.display = "none";
    e1.style.display = "none";
    e2.style.display = "none";
    e3.style.display = "none";

    if (value === "books") {
      b.style.display = "flex";
      h.style.display = "flex";
      e1.style.display = "flex";
    } else if (value === "earbuds") {
      e.style.display = "flex";
      bo.style.display = "flex";
      e2.style.display = "flex";
    } else if (value === "croptops") {
      c.style.display = "flex";
      t.style.display = "flex";
      e3.style.display = "flex";
    } else if (value === "home") {
      ho.style.display = "block";
    }
  }

  return (
    <>
      <h3><b>Afma.com 🛒</b></h3>
      <div className="main">
        <select name="query" id="selectvalue">
          <option value="home">🏠 Home</option>
          <option value="books">📚 Books</option>
          <option value="croptops">👗 Crop Tops</option>
          <option value="earbuds">🎧 Ear Pods</option>
        </select>
        <button onClick={searchItems}>Search</button>
      </div>

      {/* Home */}
      <div className="home-wrapper" id="homes">
        <h1>🎉 Welcome Folks! ✨ Experience you Dreams here🛒</h1>
        <div className="home-page">
          <img src="https://cdn.shopify.com/s/files/1/0523/6310/0335/files/Screenshot_2024-02-01_105223_480x480.png?v=1706764972" alt="no img"/>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6p5u_QlFFcsoP4bu-n4XsppkQeMStz-LxlA&s" alt="no img"/>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzzEYx8neRU8MUo_w0tsL0kEflZ2-R0oELGg&s" alt="no img"/>
        </div>
      </div>

      {/* Books */}
      <div className="girl-cont" id="boo">
        <div className="girl">
          <img src="https://m.media-amazon.com/images/I/81E3hDPr3eL.jpg" alt="no img"/>
        </div>
        <div className="goodgirl">
          <h4>Pip Fitz-Amobi, a brilliant woman, is unsure whether school girl Andie Bell 
              was killed by her lover Sal Singh <br /> five years ago; they must see how far they 
              will go to protect Pip from learning the truth if Sal Singh turns out not to be the murderer</h4>
          <h3>Delivery : 29th August, Friday</h3>
          <h2>Price: Rs.1000</h2>
          <button>🛒 Add to cart</button>
        </div>
      </div>
      <div className="extra1" id="ex1">
        <h2>Best Seller</h2>
        <img src="https://storage.googleapis.com/du-prd/books/images/9781501110375.jpg" alt="no img"/>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaUlzz6LiBG4dXD2LZ6yJRPBZVr3a316xxkg&s" alt="no img"/>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5RgJbOCcLAv9zrv3u5qiSh_1bFWtelt73Xw&s" alt="no img"/>
      </div>
      <div className="harry-cont" id="hp">
        <div className="harry">
          <img src="https://cdnattic.atticbooks.co.ke/img/H727803.jpg" alt="No image"/>
          <img src="https://m.media-amazon.com/images/S/aplus-media-library-service-media/b50bd8ab-401f-47d6-a849-33b6cee866eb.__CR0,0,1940,600_PT0_SX970_V1___.png" alt="No image"/>
        </div>
        <div className="harry-det" id="hpdet">
          <h4>Harry Potter is a series of seven fantasy novels written by British author J. K. Rowling. <br />
                The novels chronicle the lives of a young wizard, Harry Potter, and his friends, Ron Weasley and Hermione Granger, <br />
                all of whom are students at Hogwarts School of Witchcraft and Wizardry.</h4>
          <h3>Delivery : 29th August, Friday</h3>
          <h2>Price: Rs.2000</h2>
          <button>🛒 Add to cart</button>
        </div>
      </div>

      {/* Earbuds */}
      <div className="earbuds" id="earbuds">
        <div className="boat">
          <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSXXHmlWxJYjZI03gFurykPtlLvfDA6xi980_dLMRcRaDS1oap_ikJZAcs9REa375aqELT3OVlVdLrs2uMse7zm6uG_Prv6LotQI-ucFu5rFDcFP2kMI4aPbFMC2TsYsoWt2xC4GvQ&usqp=CAc" alt="no img"/>
        </div>
        <div className="earcont">
          <h4>Boat earbuds are generally considered a good option , particularly for <br /> budget-conscious consumers 
             seeking trendy designs and decent sound quality. </h4>
          <h3>Delivery : 29th August, Friday</h3>
          <h2>Price: Rs. 1000</h2>
          <button>🛒 Add to cart</button>
        </div>
      </div>
      <div className="extra2" id="ex2">
        <h2>Best Seller</h2>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXDeVgTUOvxzrmnadEyK1Bg_xM2g8aJPh31g&s" alt="no img"/>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMup9ox9ZdQ-B1cMTwwp_7qx--tYlgeWyJDA&s" alt="no img"/>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf_8XYnh-SqULwTClbk9jmBUctqM6a0OLMHQ&s" alt="no img"/>
      </div>
      <div className="boult" id="boult">
        <div className="boultimg">
          <img src="https://m.media-amazon.com/images/I/618nA62EPbL._UF1000,1000_QL80_.jpg" alt="no img"/>
        </div>
        <div className="boult-cont">
          <h4>Boult Audio, recently rebranded as GOBOULT, offers a variety of Bluetooth earbuds in India, <br />
                catering to different budgets and needs. They are known for their affordable pricing <br />
                and often feature deep bass, clear audio, and comfortable designs. </h4>
          <h3>Delivery : 29th August, Friday</h3>
          <h2>Price: Rs.3000</h2>
          <button>🛒 Add to cart</button>
        </div>
      </div>
      <div className="extra3" id="ex3">
        <h2>Best Seller</h2>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe4TtzD40_ZnBQAelWFdBg77RT4AT-zYGdvA&s" alt="no img"/>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwSUvh0ajP3KL9eRwdFhxdWqYd9sFExMgprA&s" alt="no img"/>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5WbGrl3bN-JRKzzH3-7t8m47ZcHgSY-lflg&s" alt="no img"/>
      </div>

      {/* Crop Tops */}
      <div className="crops">
        <div className="crop">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0U5B3yGdVKssNaES9Os6C4QFJnz-PHzJRVg&s" alt="no img"/>
        </div>
        <div className="crop-det">
          <h4>Women crop top is made of waffle (wool Cotton) fabric, which is soft, <br />
                stretchy, breathable, comfortable, and lightweight.<br />
                Crop shirts are designed for trendy women, with a v-neck and crop design. </h4>
          <h3>Delivery : 29th August, Friday</h3>
          <h2>Price: Rs.599</h2>
          <button>🛒 Add to cart</button>
        </div>
      </div>
      <div className="tops">
        <div className="top">
          <img src="https://images.meesho.com/images/products/134156639/5hb6q_512.webp?width=512" alt="no img"/>
        </div>
        <div className="top-det">
          <h4>Made from a soft, durable polyester blend, this crop top provides a comfortable and breathable fit, <br />
                ideal for all-day wear . Summer tops are easy to match with high waist shorts, skirts, sweatpants, leggings, jeans, denim jackets, <br />
                and boots. When the weather turns cooler, pair them with a cardigan, <br />
                blazer, jacket, or knitwear for versatile and fashionable wear.</h4>
          <h3>Delivery : 29th August, Friday</h3>
          <h2>Price: Rs.499</h2>
          <button>🛒 Add to cart</button>
        </div>
      </div>
    </>
  );
}

export default App;
