import { Table } from "antd";

const columns = [
  { title: 'Product ID', dataIndex: 'ProductID' },
  { title: 'Product Type', dataIndex: 'ProductType' },
  { title: 'Fat Content', dataIndex: 'FatContent' },
  { title: 'MRP', dataIndex: 'MRP' },
  { title: 'Outlet Type', dataIndex: 'OutletType' },
  { title: 'Location Type', dataIndex: 'LocationType' }
];


const DataTable = ({data}) => <Table style={{ marginTop: 24 }} dataSource={data} columns={columns} rowKey="ProductID" />;

export default DataTable;