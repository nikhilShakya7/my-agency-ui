import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import Table from "../Table";

afterEach(cleanup);

const DUMMY_TABLE_DATA = [
  {
    propspectsName: "Harry Kane",
    productName: "Live Life Premier",
    lastUpdated: <div className="test">12/05/2019</div>,
    status: (
      <button type="button" className="btn btn-link">
        Pending Premium
      </button>
    ),
  },
  {
    propspectsName: "Casdan Moro",
    productName: "Live Life Premier",
    lastUpdated: <div className="test">12/05/2019</div>,
    status: (
      <button type="button" className="btn btn-link">
        Pending Premium
      </button>
    ),
  },
  {
    propspectsName: "Casdan Moro",
    productName: "Investor Advantage Premier",
    lastUpdated: <div className="test">5/01/2019</div>,
    status: (
      <button type="button" className="btn btn-link">
        Pending Premium
      </button>
    ),
  },
  {
    propspectsName: "Marissa Moore",
    productName: "Live Life Premier",
    lastUpdated: <div className="test">6/05/2019</div>,
    status: (
      <button type="button" className="btn btn-link">
        Pending Premium
      </button>
    ),
  },
];

const DUMMY_COLUMNS = [
  {
    label: "Prospects Name",
    value: "propspectsName",
  },
  {
    label: "Product Name",
    value: "productName",
  },
  {
    label: "Last Updated",
    value: "lastUpdated",
  },
  {
    label: "Status",
    value: "status",
  },
];

it("renders correctly", () => {
  const handleRowClick = jest.fn();

  render(
    <Table
      className="testClassName"
      dataList={DUMMY_TABLE_DATA}
      columns={DUMMY_COLUMNS}
      onRowClick={handleRowClick}
    />
  );

  const table = screen.getByTestId("table");
  const headers = within(table).getAllByRole("columnheader");

  headers.forEach((header, idx) => {
    expect(header).toHaveTextContent(DUMMY_COLUMNS[idx].label);
  });

  expect(table).toHaveClass("met-table", "testClassName");

  const actionCells = screen.getAllByTestId("table-row-action");
  fireEvent.click(actionCells[0]);

  expect(handleRowClick).toHaveBeenCalled();
});
