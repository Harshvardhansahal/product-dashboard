import { useEffect, useState } from "react";
import axios from "axios";
import { Layout, Typography } from "antd";
import KPICards from "./components/KPICards";
import DataTable from "./components/DataTable.jsx";
import BarChartComponent from "./components/BarChartComponent.jsx";
import PieChartComponent from "./PieChartComponent.jsx";
import Filters from "./components/Filters.jsx";
const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const API_URL = "http://localhost:3001/products";
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({
    FatContent: [],
    ProductType: "",
    OutletType: "",
    LocationType: "",
  });

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await axios.get(API_URL);
      console.log(response.data);
      setData(response.data);
      setFilteredData(response.data);
      return response.data;
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let newData = [...data];
    if (filters.FatContent.length > 0) {
      newData = newData.filter((item) =>
        filters.FatContent.includes(item.FatContent)
      );
    }
    if (filters.ProductType) {
      newData = newData.filter(
        (item) => item.ProductType === filters.ProductType
      );
    }
    if (filters.OutletType) {
      newData = newData.filter(
        (item) => item.OutletType === filters.OutletType
      );
    }
    if (filters.LocationType) {
      newData = newData.filter(
        (item) => item.LocationType === filters.LocationType
      );
    }
    setFilteredData(newData);
  }, [filters, data]);

  const getAvgMRPData = () => {
    const groups = {};
    filteredData.forEach(({ ProductType, MRP }) => {
      if (!groups[ProductType]) groups[ProductType] = [];
      groups[ProductType].push(MRP);
    });

    return Object.keys(groups).map((type) => ({
      ProductType: type,
      avgMRP: (
        groups[type].reduce((a, b) => a + b, 0) / groups[type].length
      ).toFixed(2),
    }));
  };

  const fatOptions = [...new Set(data.map((d) => d.FatContent))];
  const productOptions = [...new Set(data.map((d) => d.ProductType))];
  const outletOptions = [...new Set(data.map((d) => d.OutletType))];
  const locationOptions = [...new Set(data.map((d) => d.LocationType))];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{ background: "#fff", display: "flex", alignItems: "center" }}
      >
        <Title level={2}>Product Dashboard</Title>
      </Header>
      <Content style={{ marginTop: 24 }}>
        <Filters
          filters={filters}
          setFilters={setFilters}
          fatOptions={fatOptions}
          productOptions={productOptions}
          outletOptions={outletOptions}
          locationOptions={locationOptions}
        />
        <BarChartComponent data={getAvgMRPData()} />
        <PieChartComponent data={filteredData} />
        <KPICards totalProducts={filteredData.length} />
        <DataTable data={filteredData} />
      </Content>
    </Layout>
  );
}

export default App;
