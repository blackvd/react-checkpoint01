import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import { product } from './product'
import Image from './Image'
import Name from './Name'
import Description from './Description'
import Price from './Price'

function App() {
    const name = 'Jean Aristide'

    return (
        <>
            <Container style={{marginTop: 15}}>
                <Card style={{ width: '18rem' }}>
                    <Image image={product.image}/>
                    <Card.Body>
                        <Card.Title><Name name={product.name} /></Card.Title>
                        <Card.Text>
                            <Description description={product.description} />
                        </Card.Text>
                        <Row>
                            <Col><Price price={product.price} /></Col>
                            <Col>
                                <div className="d-grid gap-2">
                                    <Button variant='primary'>Buy</Button>
                                </div>
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>

                <hr/>

                <div style={{marginTop: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8}}>
                    {name && (
                        <img style={{height: 100, width: 100, borderRadius: '50%'}} src='/img/ps5.jpg' alt='ps5'></img>
                    )}
                    <span style={{fontSize: 20, fontWeight: 'bold'}}>Hello {!name ? 'There' : name} !</span>
                </div>

                
            </Container>
        </>
    )
}

export default App