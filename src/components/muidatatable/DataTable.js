import React, { useCallback } from "react";
import MUIDataTable from "mui-datatables";
import { Typography } from "@material-ui/core";
import { MuiThemeProvider } from "@material-ui/core/styles";

// Extends the app theme (light or dark) with mui-datatables styling, instead
// of replacing it with a default theme.
export function createDataTableTheme(outerTheme) {
  const { palette } = outerTheme;
  return {
    ...outerTheme,
    overrides: {
      ...outerTheme.overrides,
      MUIDataTable: {
        paper: {
          borderRadius: 16,
          overflow: "hidden",
          border: `1px solid ${palette.divider}`,
          backgroundColor: palette.background.paper,
        },
      },
      MUIDataTableToolbar: {
        root: {
          backgroundColor: palette.background.paper,
          padding: outerTheme.spacing(1, 2, 1, 3),
        },
      },
      MUIDataTableHeadCell: {
        fixedHeader: {
          backgroundColor: palette.background.tableHead,
          color: palette.text.secondary,
          fontWeight: 600,
          whiteSpace: "nowrap",
        },
        // Sortable headers render as buttons; give them the same colour as
        // plain headers, and highlight only the active sort column.
        data: {
          color: palette.text.secondary,
          fontWeight: 600,
        },
        toolButton: {
          color: palette.text.secondary,
        },
        sortActive: {
          color: palette.text.primary,
        },
      },
      MUIDataTableSelectCell: {
        headerCell: {
          backgroundColor: palette.background.tableHead,
        },
      },
      MUIDataTableBodyRow: {
        root: {
          "&:nth-of-type(even)": {
            backgroundColor: palette.background.hover,
          },
          "&:hover": {
            backgroundColor: palette.background.neutral,
          },
        },
      },
    },
  };
}

function DataTable({
  title,
  data,
  columns,
  options = {
    filterType: "multiselect",
    selectableRows: "none",
    elevation:'0'
  },
}) {
  const theme = useCallback((outerTheme) => createDataTableTheme(outerTheme), []);

  return (
    <div>
      <MuiThemeProvider theme={theme}>
        <MUIDataTable
          title={<Typography variant="h5"> {title}</Typography>}
          data={data}
          columns={columns}
          options={options}
        />
      </MuiThemeProvider>
    </div>
  );
}

export default DataTable;
