import MuiButton from './MuiButton';
import MuiCard from './MuiCard';
import MuiChip from './MuiChip';
import MuiCssBaseline from './MuiCssBaseline';
import MuiDialog from './MuiDialog';
import MuiIconButton from './MuiIconButton';
import MuiMenuItem from './MuiMenuItem';
import MuiOutlinedInput from './MuiOutlinedInput';
import MuiPaper from './MuiPaper';
import MuiTab from './MuiTab';
import MuiTableCell from './MuiTableCell';
import MuiTableHead from './MuiTableHead';
import MuiTableRow from './MuiTableRow';
import MuiTooltip from './MuiTooltip';
import MuiTypography from './MuiTypography';

const overrides = {
  MuiButton,
  MuiCard,
  MuiChip,
  MuiCssBaseline,
  MuiDialog,
  MuiIconButton,
  MuiMenuItem,
  MuiOutlinedInput,
  MuiPaper,
  MuiTab,
  MuiTableCell,
  MuiTableHead,
  MuiTableRow,
  MuiTooltip,
  MuiTypography,
};

// Builds the Material-UI v4 `overrides` object for one palette.
export default function createOverrides(palette, typography) {
  return Object.fromEntries(
    Object.entries(overrides).map(([name, build]) => [name, build(palette, typography)])
  );
}
