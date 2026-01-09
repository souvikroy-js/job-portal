import { authClient } from "@/lib/betterAuth/auth-client";
import { LoginFormType } from "@/lib/type";

const userSignIn = async (loginData: LoginFormType) => {
  try {
    const { error } = await authClient.signIn.email({
      email: loginData.email,
      password: loginData.password,
      rememberMe: loginData.rememberMe,
    });

    if (error) {
      return {
        isSuccess: false,
        message: error.message,
      };
    }

    return {
      isSuccess: true,
      message: "User Login Successfully 👍",
    };
  } catch (error) {
    console.log(error);

    return {
      isSuccess: false,
      message: "User Login Failed 😢",
    };
  }
};

export default userSignIn;
