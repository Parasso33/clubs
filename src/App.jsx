
// import React from 'react';
// import CardComponent from './CardComponent';
// import './CardComponent.css';

// let parasso = [
//   {
//     pic: "https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/1200px-Real_Madrid_CF.svg.png",
//     title: "REAL MADRID CF",
//     jomla: "A9wd fer9a f had lkawkab"
//   },
//   {
//     pic: "https://upload.wikimedia.org/wikipedia/fr/thumb/5/51/Logo_Chelsea.svg/800px-Logo_Chelsea.svg.png",
//     title: "CHELSEA",
//     jomla: "Kabir London"
//   },
//   {
//     pic: "https://upload.wikimedia.org/wikipedia/commons/8/8d/FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg",
//     title: "FC BAYERN MUNICH",
//     jomla: "Wa7ch Lbavari"
//   }
// ];

// function App() {
//   return (
//     <div className="container">
//       {parasso.map((item, index) => (
//         <CardComponent
//           key={index}
//           img={item.pic}
//           title={item.title}
//           jomla={item.jomla}
//         />
//       ))}
//     </div>
//   );
// }

// export default App;

import Header from "./Header";
import Cardbod from "./Cardbod";
import Footer from "./Footer";
import CardContainer from "./CardContainer";
import "./App.css"
function App() {
  const cards = [
    {
      pic: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
      title: "REAL MADRID CF",
      jomla: "A9wd fer9a f had lkawkab"
    },
    {
      pic: "https://upload.wikimedia.org/wikipedia/fr/5/51/Logo_Chelsea.svg",
      title: "CHELSEA",
      jomla: "Kabir London"
    },
    {
      pic: "https://upload.wikimedia.org/wikipedia/commons/8/8d/FC_Bayern_München_logo_%282024%29.svg",
      title: "FC BAYERN MUNICH",
      jomla: "Wa7ch Lbavari"
    }
  ];

  return (
    <>
      <Header
        link1="Madridistas"
        link2="Tour"
        link3="Boutique"
        link4="RM Play"
        href1="https://madridistas.com/en-US/madridistas/landing"
        href2="https://www.realmadrid.com/sites/fr/tour-bernabeu"
        href3="https://shop.realmadrid.com/fr-fr/"
        href4="https://play.realmadrid.com/home"
      />
      <Cardbod cards={cards} />
    <div className="container">
      <CardContainer img = "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" title="REAL MADRID CF"/>
      <CardContainer img = "https://upload.wikimedia.org/wikipedia/fr/5/51/Logo_Chelsea.svg" title="CHELSEA"/>
      <CardContainer img = "https://upload.wikimedia.org/wikipedia/commons/8/8d/FC_Bayern_München_logo_%282024%29.svg" title="FC BAYERN MUNICH"/>
      </div>
      <Footer
        logo="https://cdn.cookielaw.org/logos/c046eb22-33d5-43cd-9e7b-28a54872fef2/0195b3a0-3207-70a4-9e99-3bb602ff4819/b8c365f2-5db9-433a-a52d-bff3c3508449/LogoRM.png"
        placeholder="Enter your email"
      />
    </>
  );
}

export default App;