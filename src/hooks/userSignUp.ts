import { authClient } from "@/lib/betterAuth/auth-client";
import { RegisterFormType } from "@/lib/type";

const userSignUp = async (registerData: RegisterFormType) => {
  try {
    const { error } = await authClient.signUp.email({
      name: registerData.name,
      email: registerData.email,
      password: registerData.password,
    });

    if (error) {
      return {
        isSuccess: false,
        message: error.message,
      };
    }

    return {
      isSuccess: true,
      message: "User Registration Successfully 👍",
    };
  } catch (error) {
    console.log(error);

    return {
      isSuccess: false,
      message: "User Registration Failed 😢",
    };
  }
};

export default userSignUp;
