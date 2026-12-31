import { useState } from "react";

import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
  Alert
} from "@mui/material";

import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { registerSchema } from "../validation/authValidation";
import type { RegisterFormData } from "../validation/authValidation";

import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";

import { useNavigate } from "react-router-dom";

function RegisterPage() {

  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  const onSubmit = (data: RegisterFormData) => {

    console.log("Registration data:", data);

    setSuccess(true);

  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Start managing your investments today"
    >

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Registration form validated successfully!
          </Alert>
        )}

        <TextField
          fullWidth
          label="Full Name"
          margin="normal"
          {...register("fullName")}
          error={!!errors.fullName}
          helperText={errors.fullName?.message}
        />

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

        <Box sx={{ mt: 2 }}>

          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <PasswordField
                label="Confirm Password"
                value={field.value}
                onChange={field.onChange}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
              />
            )}
          />

        </Box>

        <Button
          fullWidth
          variant="contained"
          type="submit"
          size="large"
          sx={{ mt: 3, py: 1.5 }}
        >
          Create Account
        </Button>

        <Box
          sx={{
            textAlign: "center",
            mt: 3
          }}
        >

          <Typography variant="body2">
            Already have an account?{" "}
            <Link
              component="button"
              type="button"
              underline="hover"
              onClick={() => navigate("/login")}
            >
              Login
            </Link>
          </Typography>

        </Box>

      </Box>

    </AuthLayout>
  );
}

export default RegisterPage;