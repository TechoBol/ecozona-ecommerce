import { theme } from "../Theme";
import { GridToolbar } from "@mui/x-data-grid";

const { colors } = theme;

/* Estilo de las tablas que todavía usan DataGrid de MUI,
   para que se parezcan a la tabla propia de Ecozona
   (Table.styles) mientras se van migrando. */
export const dataGridSx = {
  border: "none",
  fontFamily: "inherit",
  color: colors.text,
  backgroundColor: colors.surface,

  "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeader": {
    backgroundColor: colors.surfaceHover,
  },
  "& .MuiDataGrid-columnHeaderTitle": {
    fontSize: 12,
    fontWeight: 600,
    color: colors.textSecondary,
  },
  "& .MuiDataGrid-columnSeparator": {
    display: "none",
  },
  "& .MuiDataGrid-cell": {
    fontSize: 13,
    borderColor: colors.divider,
  },
  "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within, & .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within":
  {
    outline: "none",
  },
  "& .MuiDataGrid-row:hover": {
    backgroundColor: colors.surfaceHover,
  },
  "& .MuiDataGrid-row.Mui-selected, & .MuiDataGrid-row.Mui-selected:hover": {
    backgroundColor: colors.surfaceHover,
  },
  "& .MuiDataGrid-footerContainer": {
    borderColor: colors.divider,
  },
  "& .MuiDataGrid-toolbarContainer": {
    padding: "12px 16px",
  },
  "& .MuiInputBase-root": {
    borderRadius: 999,
    backgroundColor: colors.surface,
    border: `1px solid ${colors.border}`,
    paddingLeft: "12px",
    fontFamily: "inherit",
    fontSize: 14,
  },
  "& .MuiInputBase-root::before, & .MuiInputBase-root::after": {
    display: "none",
  },
};

/* Textos de la grilla en español */
export const dataGridLocaleText = {
  noRowsLabel: "Sin registros",
  noResultsOverlayLabel: "Sin resultados",
  toolbarQuickFilterPlaceholder: "Buscar...",
  toolbarColumns: "Columnas",
  toolbarFilters: "Filtros",
  toolbarDensity: "Densidad",
  toolbarExport: "Exportar",
  footerRowSelected: (count) =>
    count === 1 ? "1 fila seleccionada" : `${count.toLocaleString()} filas seleccionadas`,
  MuiTablePagination: {
    labelRowsPerPage: "Filas por página",
    labelDisplayedRows: ({ from, to, count }) =>
      `${from}–${to} de ${count !== -1 ? count : `más de ${to}`}`,
  },
};

export const defaultDataGridProps = {
  pageSizeOptions: [15, 30, 50],
  initialState: {
    pagination: {
      paginationModel: { pageSize: 15, page: 0 },
    },
  },
  disableRowSelectionOnClick: true,
  localeText: dataGridLocaleText,
  slots: { toolbar: GridToolbar },
  slotProps: {
    toolbar: {
      showQuickFilter: true,
      quickFilterProps: { debounceMs: 300 },
    },
  },
  sx: dataGridSx,
};