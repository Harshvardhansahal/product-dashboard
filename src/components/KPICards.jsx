import { Card, Col, Row } from "antd"

const KPICards = ({totalProducts}) => {
    return (
        <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
            <Col span={8}>
                <Card title="Total Products">
                    {totalProducts} total products
                </Card>
            </Col>
        </Row>
    );
}

export default KPICards;