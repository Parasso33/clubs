
import './Cardbod.css';
import CardComponent from './CardComponent';

function Cardbod({ cards }) {
  return (
    <div className="card-container">
      {cards.map((el, index) => (
        <CardComponent
          key={index}
          img={el.pic}
          title={el.title}
          jomla={el.jomla}
        />
      ))}
    </div>
  );
}

export default Cardbod;
;
