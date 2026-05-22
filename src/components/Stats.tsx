import { Card, Statistic, Row, Col } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, UnorderedListOutlined } from '@ant-design/icons';

const Stats = ({ tasks }: any) => {
  const total = tasks.length;
  const completadas = tasks.filter((t: any) => t.completed).length;
  const pendientes = total - completadas;

  return (
    <Row gutter={16}>
      <Col span={8}>
        <Card>
          <Statistic title="Total tareas" value={total} prefix={<UnorderedListOutlined />} />
        </Card>
      </Col>
      <Col span={8}>
        <Card>
          <Statistic
            title="Completadas"
            value={completadas}
            prefix={<CheckCircleOutlined />}
            valueStyle={{ color: '#3f8600' }}
          />
        </Card>
      </Col>
      <Col span={8}>
        <Card>
          <Statistic
            title="Pendientes"
            value={pendientes}
            prefix={<ClockCircleOutlined />}
            valueStyle={{ color: '#cf1322' }}
          />
        </Card>
      </Col>
    </Row>
  );
};

export default Stats;