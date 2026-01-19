import React from 'react';
import { Container, Card, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
import './App.css';

// You can change this to your first name, or leave it empty
const firstName = ""; // Change this to your first name, e.g., "John"

function App() {
  return (
    <div className="App">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col xs={12} md={10} lg={8}>
            <Card className="product-card shadow-lg">
              <Card.Body>
                <Image />
                <Card.Title className="mt-3">
                  <Name />
                </Card.Title>
                <Card.Subtitle className="mb-3 text-muted">
                  <Price />
                </Card.Subtitle>
                <Card.Text>
                  <Description />
                </Card.Text>
              </Card.Body>
            </Card>
            
            <div className="greeting-section mt-4 text-center">
              <h3 className="greeting-text">
                {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
              </h3>
              {firstName && (
                <div className="mt-3">
                  <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=200&fit=crop" 
                    alt="Welcome" 
                    className="greeting-image rounded-circle shadow"
                  />
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
