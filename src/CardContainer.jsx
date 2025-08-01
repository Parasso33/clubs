import  "./CardContainer.css";

function CardContainer({ img, title }) {
  return (
    <div className="custom-card">
      <img src={img} alt={title} />
      <h2>{title}</h2>
    </div>
   
  );
}

export default CardContainer;

