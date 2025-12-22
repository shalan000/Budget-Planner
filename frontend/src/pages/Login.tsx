import {
    Box,
    Button,
    Container,
    TextField,
    Typography,
    Paper,
    Link,
    InputAdornment
  } from "@mui/material";
  import EmailIcon from "@mui/icons-material/Email";
  import LockIcon from "@mui/icons-material/Lock";
  import { Link as RouterLink } from "react-router-dom";
  
  const Login = () => {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #e3f2fd, #f5f5f5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Container maxWidth="sm">
          <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
            <Typography variant="h4" align="center" fontWeight={600} gutterBottom>
              Budget Tracker
            </Typography>
  
            <Typography
              variant="body2"
              align="center"
              color="text.secondary"
              mb={3}
            >
              Welcome back! Please login to your account
            </Typography>
  
            <Box component="form">
              <TextField
                fullWidth
                label="Email"
                margin="normal"
                type="email"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon/>
                    </InputAdornment>
                  ),
                }}
              />
  
              <TextField
                fullWidth
                label="Password"
                margin="normal"
                type="password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />
  
              <Box textAlign="right" mt={1}>
                <Link href="#" underline="hover" fontSize={14}>
                  Forgot password?
                </Link>
              </Box>
  
              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, py: 1.2 }}
              >
                Login
              </Button>
  
              <Typography
                variant="body2"
                align="center"
                mt={3}
              >
                Don’t have an account?{" "}
                <Link component={RouterLink} to="/register" underline="hover">
                  Sign up
                </Link>
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Box>
    );
  };
  
  export default Login;
  