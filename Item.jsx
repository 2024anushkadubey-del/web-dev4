function Item({ title, image, price }) {
  return (
    <div>
      <h3>{title}</h3>
      <img src={image} width="200" />
      <p>Price: ${price}</p>
    </div>
  );
}

export default Item;