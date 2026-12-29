import { useState } from "react";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/signupForm";
import {
  Container,
  Grid,
  Stack,
  Divider,
  Chip,
  Button,
  Typography,
} from "@mui/material";
import { secondaryColor } from "../../utils/colors";
import { Google } from "@mui/icons-material";

const AuthComponent = (children) => {
  const [login, setLogin] = useState(true);

  const toggleLogin = (e) => {
    e.preventDefault();
    setLogin(!login);
  };
  return (
    <Container
      maxWidth="sm"
      sx={{
        background: secondaryColor,
        padding: "3rem",
        borderRadius: "0.5rem",
      }}
    >
      <Stack alignItems="center" spacing={2}>
        {login === true ? <LoginForm /> : <SignupForm />}
        <Divider>
          <Chip label="OR" />
        </Divider>
        <Button variant="contained" fullWidth startIcon={<Google />}>
          Sign in with Google
        </Button>
        <Grid
          container
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={1}
        >
          <Grid>
            <Typography>
              {" "}
              {login
                ? "If you don't have an account"
                : "If you already have an account"}
            </Typography>
          </Grid>
          <Grid>
            <Button onClick={toggleLogin} variant="text">
              {!login ? "Log in" : "Sign up"}
            </Button>
          </Grid>
        </Grid>
      </Stack>
    </Container>
  );
};

export default AuthComponent;
