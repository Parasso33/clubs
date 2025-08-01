import './CardComponent.css'
function CardComponent({ title, img, jomla }) {
    return (
        <div className='dir'>
            <div className="prs">
                <img src={img}/>
                <h1>{title}</h1>
                <p>{jomla}</p>
            </div>
        </div>
    );
}
export default CardComponent;

