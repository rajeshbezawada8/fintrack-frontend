import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
  FormControlLabel,
  Checkbox
} from "@mui/material";

import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../validation/authValidation";
import type { LoginFormData } from "../validation/authValidation";

import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";

import { useNavigate } from "react-router-dom";

function LoginPage() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = (data: LoginFormData) => {
    console.log("Demo login:", data.email);

    navigate("/dashboard");
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to manage your investments"
    >

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >

        <TextField
          fullWidth
          label="Email Address"
          margin="normal"
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <Box sx={{ mt: 2 }}>

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <PasswordField
                label="Password"
                value={field.value}
                onChange={field.onChange}
                error={!!errors.password}
                helperText={errors.password?.message}
              />
            )}
          />

        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 1
          }}
        >
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="Remember me"
          />

          <Link
            component="button"
            type="button"
            underline="hover"
            onClick={() => alert("Forgot password feature coming soon")}
          >
            Forgot password?
          </Link>

        </Box>

        <Button
          fullWidth
          variant="contained"
          type="submit"
          size="large"
          sx={{ mt: 3, py: 1.5 }}
        >
          Login
        </Button>

        <Box
          sx={{
            textAlign: "center",
            mt: 3
          }}
        >

          <Typography variant="body2">
            Don't have an account?{" "}
            <Link
              component="button"
              type="button"
              underline="hover"
              onClick={() => navigate("/register")}
            >
              Create Account
            </Link>
          </Typography>

        </Box>

      </Box>

    </AuthLayout>
  );
}

export default LoginPage;