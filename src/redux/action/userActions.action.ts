export const REGISTER_USER = "REGISTER_USER";

export interface UserPayload {
  email: string;
  password: string;
}

export const registerUser = (payload: UserPayload) => {
  return {
    type: REGISTER_USER,
    payload,
  };
};
