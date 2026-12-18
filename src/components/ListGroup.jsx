export default function ListGroup() {
    const items = ["An item", "A second item", "A third item", "A fourth item", "And a fifth one"];
  return (
    <div>
        <h1>List Group</h1>
        <ul className="list-group">
          {items.map((item, index) => (
            <li className="list-group-item" key={index}>
              {item}
            </li>
          ))}
        </ul>
    </div>
  );
}



