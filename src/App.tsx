import { useState } from "react";
import {
  Container,
  Typography,
  Stack,
  Autocomplete,
  TextField,
} from "@mui/material";
import { generateOptions } from "./utils/helper";
import { GridDirection } from "./components/GridDirection";

function App() {
  const [size] = useState(5);
  const [value, setValue] = useState("1,1 NORTH");
  const options = generateOptions(size);

  return (
    <Container
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <Stack spacing={2} alignItems="center">
        <Typography variant="h5" textAlign="center">
          Grid Direction ({size}×{size})
        </Typography>
        <Autocomplete
          freeSolo
          options={options}
          value={value}
          onChange={(_, newValue) => setValue(newValue || "")}
          onInputChange={(_, newInputValue) => setValue(newInputValue)}
          renderInput={(params) => (
            <TextField
              {...params}
              label={`Input (0–${size - 1},0–${size - 1} DIRECTION)`}
              fullWidth
            />
          )}
          sx={{ width: 300 }}
        />
        <GridDirection input={value} size={size} />
      </Stack>
    </Container>
  );
}

export default App;
