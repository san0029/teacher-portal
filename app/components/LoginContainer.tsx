"use client"; // required for Next.js App Router

import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    const email = data.get("email");
    const password = data.get("password");
    if (email == "san@gmail.com" && password == "san") {
      router.replace("./teacherPortal");
    }
    console.log({ email, password });
  };

  return (
    <Box
      sx={{
        minHeight: "60%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "skyBlue",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: 350 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Login
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            label="Email"
            name="email"
            type="email"
            required
          />

          <TextField
            fullWidth
            margin="normal"
            label="Password"
            name="password"
            type="password"
            required
          />

          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            Login
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default LoginForm;
