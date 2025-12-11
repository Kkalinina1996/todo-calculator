import React, { useState } from "react";
import { Container, Typography, TextField, Button } from "@mui/material";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  function handleNum1Change(e) {
    setNum1(e.target.value);
  }

  function handleNum2Change(e) {
    setNum2(e.target.value);
  }

  function handleAddition() {
    setResult(Number(num1) + Number(num2));
  }

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>
        Калькулятор
      </Typography>

      <TextField
        label="Число 1"
        variant="outlined"
        margin="normal"
        fullWidth
        value={num1}
        onChange={handleNum1Change}
        type="number"
      />

      <TextField
        label="Число 2"
        variant="outlined"
        margin="normal"
        fullWidth
        value={num2}
        onChange={handleNum2Change}
        type="number"
      />

      <Button
        variant="contained"
        color="primary"
        onClick={handleAddition}
        fullWidth
        sx={{ mt: 2 }}
      >
        Сложение
      </Button>

      <Typography variant="h5" sx={{ mt: 3 }}>
        Результат: {result}
      </Typography>
    </Container>
  );
}

export default Calculator;
