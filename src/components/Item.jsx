import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Item({serv}) {
  return (
    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src={serv.img} />
      <Card.Body>
        <Card.Title>{serv.title}</Card.Title>
        <Card.Text>
         {serv.description}
         </Card.Text>
         <Card.Text>
         {serv.price}
        </Card.Text>
        <Button variant="primary">Ver más...</Button>
      </Card.Body>
    </Card>
  );
}

export default Item;