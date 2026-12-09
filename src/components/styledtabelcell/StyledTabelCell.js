import { TableCell, TableRow } from "@material-ui/core";
import { withStyles } from "@material-ui/core/styles";

export const StyledTableCell = withStyles((theme) => ({
    head: {
      backgroundColor: theme.palette.background.default,
      color: theme.palette.text.secondary,
      fontWeight: 500,
    },
    body: {
      color: theme.palette.text.secondary,
      fontSize: 14,
    },
  }))(TableCell);

export const StyledTableRow = withStyles(() => ({
    root: {},
  }))(TableRow);

export const TableCellStyled = withStyles((theme) => ({
    head: {
      
      fontWeight : 500,
    },
    body: {
        color : theme.palette.text.secondary,
      fontSize: 14,
    },
  }))(TableCell);

export const GeneralStyledTableCell = withStyles(() => ({
    head: {
    
    },
  }))(TableCell);