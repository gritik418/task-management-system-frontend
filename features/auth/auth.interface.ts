export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  accessToken?: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  errors?: Partial<LoginInput>;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  errors?: Partial<RegisterInput>;
}
