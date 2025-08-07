import { Col, Row, Select } from "antd";

const Filters = ({ filters, setFilters, fatOptions, productOptions, outletOptions, locationOptions }) => {
    return (
      <Row gutter={[16, 16]} style={{ marginTop: 24, marginBottom: 24 }}>
        <Col span={6}>
          <Select
            mode="multiple"
            placeholder="Select Fat Content"
            style={{ width: "100%" }}
            onChange={(value) => setFilters({ ...filters, FatContent: value })}
          >
            {fatOptions.map((option) => (
              <Select.Option key={option} value={option}>
                {option}
              </Select.Option>
            ))}
          </Select>
        </Col>
        <Col span={6}>
          <Select
            placeholder="Select Product Type"
            style={{ width: "100%" }}
            onChange={(value) => setFilters({ ...filters, ProductType: value })}
            allowClear
          >
            {productOptions.map((option) => (
              <Select.Option key={option} value={option}>
                {option}
              </Select.Option>
            ))}
          </Select>
        </Col>
        <Col span={6}>
          <Select
            placeholder="Select Outlet Type"
            style={{ width: "100%" }}
            onChange={(value) => setFilters({ ...filters, OutletType: value })}
            allowClear
          >
            {outletOptions.map((option) => (
              <Select.Option key={option} value={option}>
                {option}
              </Select.Option>
            ))}
          </Select>
        </Col>
        <Col span={6}>
        <Select
          placeholder="Select Location Type"
          style={{ width: '100%' }}
          onChange={(value) => setFilters({ ...filters, LocationType: value })}
          allowClear
        >
          {locationOptions.map((option) => (
              <Select.Option key={option} value={option}>
                {option}
              </Select.Option>
            ))}
        </Select>
      </Col>
      </Row>
    );
}

export default Filters;