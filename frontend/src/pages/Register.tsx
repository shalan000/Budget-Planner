import { Box, Button, Container, IconButton, InputAdornment, Link, Paper, TextField, Typography } from "@mui/material"
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import { Link as RouterLink } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";

const Register = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
              Welcome! Please register to your account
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
                label="Name"
                margin="normal"
                type="text"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon/>
                    </InputAdornment>
                  ),
                }}
              />
  
              <TextField
                fullWidth
                label="Password"
                margin="normal"
                type={showPassword ? "text" : "password"}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                label="Confirm Password"
                margin="normal"
                type={showConfirmPassword ? "text" : "password"}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon/>
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                        {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
  
              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, py: 1.2 }}
              >
                Register
              </Button>
  
              <Typography
                variant="body2"
                align="center"
                mt={3}
              >
                Already have an account?{" "}
                <Link component={RouterLink} to="/login" underline="hover">
                  Login
                </Link>
              </Typography>
            </Box>
          </Paper>
        </Container>
        </Box>
    )
};

export default Register;