export interface RegisterUserRequest {
  fullname: string;
  username: string;
  email: string;
  phone_number: string;
  date_of_birth: string;
  password: string;
}

export interface LoginUserRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  userId: number;
}
