import React, { useState } from "react";
import { Container, Typography, TextField, Button, Box } from "@mui/material";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const handleNum1Change = (e) => setNum1(e.target.value);
  const handleNum2Change = (e) => setNum2(e.target.value);

  const handleAddition = () => setResult(Number(num1) + Number(num2));
  const handleSubtraction = () => setResult(Number(num1) - Number(num2));
  const handleMultiplication = () => setResult(Number(num1) * Number(num2));
  const handleDivision = () => {
    if (Number(num2) === 0) {
      setResult("Cannot divide by zero!");
    } else {
      setResult(Number(num1) / Number(num2));
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>
        Simple Calculator
      </Typography>

      <TextField
        label="Number 1"
        variant="outlined"
        margin="normal"
        fullWidth
        value={num1}
        onChange={handleNum1Change}
        type="number"
      />
      <TextField
        label="Number 2"
        variant="outlined"
        margin="normal"
        fullWidth
        value={num2}
        onChange={handleNum2Change}
        type="number"
      />

      <Box display="flex" justifyContent="space-between" mt={2} gap={1}>
        <Button variant="contained" onClick={handleAddition} fullWidth>
          Addition
        </Button>
        <Button variant="contained" onClick={handleSubtraction} fullWidth>
          Subtraction
        </Button>
        <Button variant="contained" onClick={handleMultiplication} fullWidth>
          Multiplication
        </Button>
        <Button variant="contained" onClick={handleDivision} fullWidth>
          Division
        </Button>
      </Box>

      <Typography variant="h5" sx={{ mt: 3 }}>
        Result: {result}
      </Typography>
    </Container>
  );
}

export default Calculator;
